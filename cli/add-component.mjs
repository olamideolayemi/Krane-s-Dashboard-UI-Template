#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const uiRoot = path.resolve(repoRoot, 'packages/ui');
const uiSrcRoot = path.resolve(uiRoot, 'src');
const uiPackageJsonPath = path.resolve(uiRoot, 'package.json');

const templatesRoot = path.resolve(repoRoot, 'templates');
const templatesSrcRoot = path.resolve(templatesRoot, 'src');
const templatesPackageJsonPath = path.resolve(templatesRoot, 'package.json');

const playgroundPackageJsonPath = path.resolve(repoRoot, 'apps/playground/package.json');

const helpText = [
  'admin-ui CLI',
  '',
  'Usage:',
  '  admin-ui add <component-name> [target-dir] [--no-install]',
  '  admin-ui add template <template-name> [target-dir] [--no-install]',
  '',
  'Examples:',
  '  admin-ui add button',
  '  admin-ui add data-table ./apps/playground',
  '  admin-ui add template crm',
  '  admin-ui add template analytics-drilldown ./my-app --no-install'
].join('\n');

function printHelpAndExit(code = 0) {
  process.stdout.write(`${helpText}\n`);
  process.exit(code);
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function detectPackageManager(targetRoot) {
  if (fs.existsSync(path.join(targetRoot, 'pnpm-lock.yaml'))) return 'pnpm';
  if (fs.existsSync(path.join(targetRoot, 'yarn.lock'))) return 'yarn';
  if (fs.existsSync(path.join(targetRoot, 'bun.lockb'))) return 'bun';
  return 'npm';
}

function toPosixRelative(from, to) {
  return path.relative(from, to).split(path.sep).join('/');
}

function resolveLocalImport(importerAbsolutePath, specifier) {
  const base = path.resolve(path.dirname(importerAbsolutePath), specifier);
  const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}.jsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }

  return null;
}

function packageNameFromImport(specifier) {
  if (specifier.startsWith('@')) {
    const [scope, name] = specifier.split('/');
    return `${scope}/${name ?? ''}`.replace(/\/$/, '');
  }
  return specifier.split('/')[0];
}

function collectGraph(entryRelPath, srcRoot, externalDeps) {
  const visited = new Set();
  const ordered = [];

  function walk(relPath) {
    if (visited.has(relPath)) return;
    visited.add(relPath);
    ordered.push(relPath);

    const absPath = path.resolve(srcRoot, relPath);
    const source = fs.readFileSync(absPath, 'utf8');
    const importMatches = source.matchAll(/from\s+['"]([^'"]+)['"]/g);

    for (const match of importMatches) {
      const specifier = match[1];
      if (specifier.startsWith('.')) {
        const resolved = resolveLocalImport(absPath, specifier);
        if (!resolved || !resolved.startsWith(srcRoot)) continue;
        walk(toPosixRelative(srcRoot, resolved));
      } else {
        const packageName = packageNameFromImport(specifier);
        if (!['react', 'react-dom'].includes(packageName)) {
          externalDeps.add(packageName);
        }
      }
    }
  }

  walk(entryRelPath);
  return ordered;
}

function copyFiles(relPaths, srcRoot, destinationRoot) {
  const copied = [];
  for (const relPath of relPaths) {
    const source = path.resolve(srcRoot, relPath);
    const destination = path.resolve(destinationRoot, relPath);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(source, destination);
    copied.push(destination);
  }
  return copied;
}

function installDependencies(targetRoot, dependencies, noInstall) {
  if (dependencies.length === 0) return { installed: [], skipped: [], command: null };

  const pm = detectPackageManager(targetRoot);
  const args = pm === 'npm' ? ['install', ...dependencies] : ['add', ...dependencies];
  const command = `${pm} ${args.join(' ')}`;

  if (noInstall) return { installed: [], skipped: dependencies, command };

  const result = spawnSync(pm, args, {
    cwd: targetRoot,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  if (result.status !== 0) {
    process.stderr.write(`Dependency install failed. Run manually:\n${command}\n`);
    return { installed: [], skipped: dependencies, command };
  }

  return { installed: dependencies, skipped: [], command };
}

function collectKnownVersions() {
  const sources = [uiPackageJsonPath, templatesPackageJsonPath, playgroundPackageJsonPath].filter((filePath) => fs.existsSync(filePath));
  const known = {};
  for (const source of sources) {
    const json = readJson(source);
    Object.assign(known, json.dependencies ?? {}, json.peerDependencies ?? {});
  }
  return known;
}

function isInsideRepo(targetRoot) {
  const relative = path.relative(repoRoot, targetRoot);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

function resolveInstallSpec(pkgName, version, targetRoot) {
  if (!version) return null;
  if (!version.startsWith('workspace:')) return `${pkgName}@${version}`;

  if (isInsideRepo(targetRoot)) {
    return `${pkgName}@${version}`;
  }

  if (pkgName.startsWith('@acme/')) {
    return null;
  }

  return `${pkgName}@latest`;
}

function findComponentEntry(componentName) {
  const searchRoots = ['components', 'admin', 'layout', 'providers'];
  for (const root of searchRoots) {
    const tsx = path.resolve(uiSrcRoot, root, `${componentName}.tsx`);
    const ts = path.resolve(uiSrcRoot, root, `${componentName}.ts`);
    if (fs.existsSync(tsx)) return toPosixRelative(uiSrcRoot, tsx);
    if (fs.existsSync(ts)) return toPosixRelative(uiSrcRoot, ts);
  }

  const files = fs.readdirSync(uiSrcRoot, { recursive: true });
  for (const file of files) {
    if (typeof file !== 'string') continue;
    if (!file.endsWith('.tsx') && !file.endsWith('.ts')) continue;
    if (path.basename(file, path.extname(file)) === componentName) {
      return file.split(path.sep).join('/');
    }
  }

  return null;
}

function findTemplateEntry(templateName) {
  const files = fs.readdirSync(templatesSrcRoot, { recursive: true });
  const normalized = templateName.toLowerCase();

  for (const file of files) {
    if (typeof file !== 'string' || !file.endsWith('.tsx')) continue;
    if (file === 'index.tsx') continue;
    const basename = path.basename(file, path.extname(file)).toLowerCase();
    const folder = path.dirname(file).split(path.sep).pop()?.toLowerCase() ?? '';
    const candidates = [basename, basename.replace(/-template$/, ''), folder];
    if (candidates.includes(normalized)) {
      return file.split(path.sep).join('/');
    }
  }

  return null;
}

function parseArgs(argv) {
  const args = argv.slice(2).filter((arg) => arg !== '--');
  if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    printHelpAndExit(0);
  }

  const command = args[0];
  if (command !== 'add') {
    process.stderr.write(`Unknown command: ${command}\n\n`);
    printHelpAndExit(1);
  }

  const noInstall = args.includes('--no-install');
  const positional = args.slice(1).filter((arg) => !arg.startsWith('--'));

  if (positional[0] === 'template') {
    const template = positional[1];
    const targetDir = positional[2] ?? process.cwd();
    if (!template) {
      process.stderr.write('Missing template name.\n\n');
      printHelpAndExit(1);
    }
    return { type: 'template', name: template, targetDir, noInstall };
  }

  const component = positional[0];
  const targetDir = positional[1] ?? process.cwd();
  if (!component) {
    process.stderr.write('Missing component name.\n\n');
    printHelpAndExit(1);
  }

  return { type: 'component', name: component, targetDir, noInstall };
}

function printResult({ kind, name, targetRoot, entryRelPath, copiedPaths, installResult, unresolvedDeps }) {
  process.stdout.write(`\nAdded ${kind} "${name}" to ${targetRoot}\n`);
  process.stdout.write(`Entry: ${entryRelPath}\n`);
  process.stdout.write(`Copied ${copiedPaths.length} file(s):\n`);
  for (const file of copiedPaths) {
    process.stdout.write(`  - ${path.relative(targetRoot, file)}\n`);
  }

  if (installResult.installed.length > 0) {
    process.stdout.write(`Installed dependencies (${installResult.installed.length}):\n`);
    for (const dep of installResult.installed) {
      process.stdout.write(`  - ${dep}\n`);
    }
  } else if (installResult.skipped.length > 0) {
    process.stdout.write('Dependencies to install:\n');
    for (const dep of installResult.skipped) {
      process.stdout.write(`  - ${dep}\n`);
    }
    process.stdout.write(`Run: ${installResult.command}\n`);
  } else {
    process.stdout.write('No external dependencies needed.\n');
  }

  if (unresolvedDeps.length > 0) {
    process.stdout.write('Unresolved imports (install manually if needed):\n');
    for (const dep of unresolvedDeps) {
      process.stdout.write(`  - ${dep}\n`);
    }
  }
}

function addComponent(name, targetRoot, noInstall, knownVersions) {
  const entryRelPath = findComponentEntry(name);
  if (!entryRelPath) {
    process.stderr.write(`Component "${name}" not found in packages/ui/src.\n`);
    process.exit(1);
  }

  const externalDeps = new Set();
  const graph = collectGraph(entryRelPath, uiSrcRoot, externalDeps);
  const copiedPaths = copyFiles(graph, uiSrcRoot, targetRoot);
  const depsToInstall = [...externalDeps]
    .map((dep) => resolveInstallSpec(dep, knownVersions[dep], targetRoot))
    .filter(Boolean)
    .sort();
  const unresolvedDeps = [...externalDeps]
    .filter((dep) => !(dep in knownVersions) || resolveInstallSpec(dep, knownVersions[dep], targetRoot) === null)
    .sort();
  const installResult = installDependencies(targetRoot, depsToInstall, noInstall);

  printResult({
    kind: 'component',
    name,
    targetRoot,
    entryRelPath,
    copiedPaths,
    installResult,
    unresolvedDeps
  });
}

function addTemplate(name, targetRoot, noInstall, knownVersions) {
  const entryRelPath = findTemplateEntry(name);
  if (!entryRelPath) {
    process.stderr.write(`Template "${name}" not found in templates/src.\n`);
    process.exit(1);
  }

  const externalDeps = new Set();
  const graph = collectGraph(entryRelPath, templatesSrcRoot, externalDeps);
  const destinationRoot = path.resolve(targetRoot, 'templates');
  const copiedPaths = copyFiles(graph, templatesSrcRoot, destinationRoot);
  const depsToInstall = [...externalDeps]
    .map((dep) => resolveInstallSpec(dep, knownVersions[dep], targetRoot))
    .filter(Boolean)
    .sort();
  const unresolvedDeps = [...externalDeps]
    .filter((dep) => !(dep in knownVersions) || resolveInstallSpec(dep, knownVersions[dep], targetRoot) === null)
    .sort();
  const installResult = installDependencies(targetRoot, depsToInstall, noInstall);

  printResult({
    kind: 'template',
    name,
    targetRoot,
    entryRelPath,
    copiedPaths,
    installResult,
    unresolvedDeps
  });
}

function main() {
  if (!fs.existsSync(uiPackageJsonPath)) {
    process.stderr.write(`Unable to locate ui package at ${uiPackageJsonPath}\n`);
    process.exit(1);
  }

  const args = parseArgs(process.argv);
  const targetRoot = path.resolve(args.targetDir);
  const knownVersions = collectKnownVersions();

  if (args.type === 'template') {
    addTemplate(args.name, targetRoot, args.noInstall, knownVersions);
    return;
  }

  addComponent(args.name, targetRoot, args.noInstall, knownVersions);
}

main();

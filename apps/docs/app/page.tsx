export default function DocsHomePage() {
  const colorTokens = [
    ['--ds-bg', 'App background'],
    ['--ds-surface', 'Card and panel surfaces'],
    ['--ds-surface-muted', 'Muted surfaces'],
    ['--ds-border', 'Borders and separators'],
    ['--ds-text', 'Primary text'],
    ['--ds-text-muted', 'Secondary text'],
    ['--ds-primary', 'Primary action'],
    ['--ds-success', 'Success state'],
    ['--ds-warning', 'Warning state'],
    ['--ds-danger', 'Danger state']
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-10 px-6 py-10">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold">Admin Dashboard UI System</h1>
        <p className="max-w-3xl text-sm text-[hsl(var(--ds-text-muted))]">
          Reusable dashboard-first design system with a component library, template vault, Storybook docs, and Next.js playground app.
        </p>
      </section>

      <section className="space-y-3 rounded-xl border border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))] p-5">
        <h2 className="text-lg font-semibold">Copy Into My Project</h2>
        <p className="text-sm text-[hsl(var(--ds-text-muted))]">Package mode:</p>
        <pre className="overflow-auto rounded-lg bg-[hsl(var(--ds-surface-muted))] p-3 text-xs">
          <code>pnpm add @acme/ui @acme/tokens @acme/themes</code>
        </pre>
        <pre className="overflow-auto rounded-lg bg-[hsl(var(--ds-surface-muted))] p-3 text-xs">
          <code>{`import '@acme/ui/src/styles.css';`}</code>
        </pre>
        <p className="text-sm text-[hsl(var(--ds-text-muted))]">Copy-paste mode:</p>
        <pre className="overflow-auto rounded-lg bg-[hsl(var(--ds-surface-muted))] p-3 text-xs">
          <code>npx admin-ui add button</code>
        </pre>
        <pre className="overflow-auto rounded-lg bg-[hsl(var(--ds-surface-muted))] p-3 text-xs">
          <code>npx admin-ui add template crm</code>
        </pre>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Token Explorer</h2>
        <p className="text-sm text-[hsl(var(--ds-text-muted))]">Live CSS variables from <code>packages/tokens/src/tokens.css</code>. Switch presets in playground or Storybook to verify behavior.</p>
        <div className="grid gap-3 md:grid-cols-2">
          {colorTokens.map(([token, description]) => (
            <div key={token} className="flex items-center gap-3 rounded-lg border border-[hsl(var(--ds-border))] bg-[hsl(var(--ds-surface))] p-3">
              <div className="h-8 w-8 rounded-md border border-[hsl(var(--ds-border))]" style={{ background: `hsl(var(${token}))` }} />
              <div>
                <p className="text-sm font-medium">{token}</p>
                <p className="text-xs text-[hsl(var(--ds-text-muted))]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Theme Presets</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[hsl(var(--ds-text-muted))]">
          <li><strong>core-enterprise</strong>: compact enterprise density with sharp visual hierarchy.</li>
          <li><strong>material-polished</strong>: softer radii and deeper ambient shadows.</li>
          <li><strong>midnight-dark</strong>: high contrast operations-style dark mode.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Contributing</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-[hsl(var(--ds-text-muted))]">
          <li>Add or update components in <code>packages/ui/src</code>.</li>
          <li>Add Storybook stories in <code>apps/docs/stories</code> with `tags: ['autodocs']` and concrete args.</li>
          <li>Add usage in <code>apps/playground/app</code> and copy-ready templates in <code>templates/src</code>.</li>
          <li>Run <code>corepack pnpm typecheck</code> and <code>corepack pnpm build</code>.</li>
        </ol>
      </section>
    </main>
  );
}

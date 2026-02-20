export type ThemePreset = 'core-enterprise' | 'material-polished' | 'midnight-dark';

export const themeClassByPreset: Record<ThemePreset, string> = {
  'core-enterprise': 'theme-core-enterprise',
  'material-polished': 'theme-material-polished',
  'midnight-dark': 'theme-midnight-dark dark'
};

export function applyThemePreset(target: HTMLElement, preset: ThemePreset) {
  target.classList.remove('theme-core-enterprise', 'theme-material-polished', 'theme-midnight-dark', 'dark');
  for (const className of themeClassByPreset[preset].split(' ')) {
    target.classList.add(className);
  }
}

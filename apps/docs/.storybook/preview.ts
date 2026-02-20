import type { Preview } from '@storybook/react';
import '@acme/ui/src/styles.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    backgrounds: {
      default: 'surface',
      values: [
        { name: 'surface', value: 'hsl(var(--ds-bg))' },
        { name: 'dark', value: '#0b1220' }
      ]
    }
  }
};

export default preview;

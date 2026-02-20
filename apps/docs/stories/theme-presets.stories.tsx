import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@acme/ui';

const meta: Meta = {
  title: 'Theming/Presets',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const PresetsOverview: Story = {
  render: () => (
    <div className="space-y-3 p-4 text-sm">
      <p><strong>core-enterprise:</strong> compact enterprise density with crisp corners.</p>
      <p><strong>material-polished:</strong> softer radii with richer ambient shadows.</p>
      <p><strong>midnight-dark:</strong> dark ops mode with cyan-accented contrast.</p>
      <Button>Token-mapped Action</Button>
    </div>
  )
};

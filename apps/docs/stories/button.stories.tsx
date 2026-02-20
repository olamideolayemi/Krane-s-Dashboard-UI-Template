import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@acme/ui';

const meta: Meta<typeof Button> = {
  title: 'Foundation/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Create report',
    variant: 'primary',
    size: 'md',
    loading: false
  },
  parameters: {
    docs: {
      description: {
        component: 'Dashboard-focused button with semantic variants and a built-in loading state.\n\nCopy with `npx admin-ui add button`.'
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="outline">
        Outline
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
      <Button {...args} variant="destructive">
        Destructive
      </Button>
    </div>
  )
};

export const Loading: Story = {
  args: {
    loading: true,
    children: 'Saving changes'
  }
};

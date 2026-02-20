import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Calendar, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut, DatePicker, Input } from '@acme/ui';

const dateMeta: Meta<typeof DatePicker> = {
  title: 'Foundation/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Date selection component for filters and forms, built with Popover + Calendar.\n\nCopy with `npx admin-ui add date-picker`.'
      }
    }
  }
};

export default dateMeta;
type DateStory = StoryObj<typeof DatePicker>;

export const DatePickerPlayground: DateStory = {
  render: () => {
    const [value, setValue] = React.useState<Date | undefined>();
    return (
      <div className="max-w-xs">
        <DatePicker value={value} onChange={setValue} />
      </div>
    );
  }
};

export const CalendarOnly: DateStory = {
  render: () => (
    <div className="w-fit">
      <Calendar mode="single" selected={new Date()} />
    </div>
  )
};

function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="space-y-3">
      <Input readOnly onFocus={() => setOpen(true)} placeholder="Focus to open command palette (Cmd/Ctrl+K pattern)" />
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search command..." />
        <CommandList>
          <CommandEmpty>No actions found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem>
              Dashboard
              <CommandShortcut>G D</CommandShortcut>
            </CommandItem>
            <CommandItem>
              Users
              <CommandShortcut>G U</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
}

export const CommandPalette: DateStory = {
  parameters: {
    docs: {
      description: {
        story: 'Command palette using the `command` primitives. Copy with `npx admin-ui add command`.'
      }
    }
  },
  render: () => <CommandDemo />
};

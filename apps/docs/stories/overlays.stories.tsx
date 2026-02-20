import type { Meta, StoryObj } from '@storybook/react';
import { Button, Combobox, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Popover, PopoverContent, PopoverTrigger, Sheet, SheetContent, SheetTrigger, toast, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@acme/ui';

const meta: Meta = {
  title: 'Foundation/Overlays',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const OverlaySet: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-6">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild><Button variant="outline">Tooltip</Button></TooltipTrigger>
          <TooltipContent>Helpful hint</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Popover>
        <PopoverTrigger asChild><Button variant="outline">Popover</Button></PopoverTrigger>
        <PopoverContent>Quick contextual content</PopoverContent>
      </Popover>

      <Dialog>
        <DialogTrigger asChild><Button>Dialog</Button></DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create resource</DialogTitle>
            <DialogDescription>Dialog component preview.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary">Cancel</Button>
            <Button>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet>
        <SheetTrigger asChild><Button variant="secondary">Sheet</Button></SheetTrigger>
        <SheetContent>
          <p className="text-sm">Slide-out panel content.</p>
        </SheetContent>
      </Sheet>

      <Button variant="outline" onClick={() => toast.success('Toast preview')}>Toast</Button>

      <div className="w-56">
        <Combobox
          options={[{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }]}
          onValueChange={() => undefined}
        />
      </div>
    </div>
  )
};

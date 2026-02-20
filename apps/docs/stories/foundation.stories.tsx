import type { Meta, StoryObj } from '@storybook/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Pagination,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea
} from '@acme/ui';

const meta: Meta = {
  title: 'Foundation/Overview',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const AllFoundation: Story = {
  render: () => (
    <div className="grid gap-4 p-4">
      <Card>
        <CardHeader>
          <CardTitle>Buttons and badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Badge>Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Inputs and selectors</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <Input placeholder="Text input" />
          <Textarea placeholder="Textarea" />
          <Select defaultValue="one">
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="one">One</SelectItem>
              <SelectItem value="two">Two</SelectItem>
            </SelectContent>
          </Select>
          <div className="space-y-2">
            <div className="flex items-center gap-2"><Checkbox /> <span>Checkbox</span></div>
            <div className="flex items-center gap-2"><Switch /> <span>Switch</span></div>
            <RadioGroup defaultValue="a" className="flex gap-3">
              <label className="flex items-center gap-2"><RadioGroupItem value="a" /> A</label>
              <label className="flex items-center gap-2"><RadioGroupItem value="b" /> B</label>
            </RadioGroup>
            <Slider defaultValue={[40]} max={100} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Navigation and disclosure</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Breadcrumbs items={[{ label: 'Dashboard', href: '#' }, { label: 'Billing', href: '#' }, { label: 'Invoices' }]} />
          <Tabs defaultValue="a">
            <TabsList>
              <TabsTrigger value="a">Tab A</TabsTrigger>
              <TabsTrigger value="b">Tab B</TabsTrigger>
            </TabsList>
            <TabsContent value="a">Content A</TabsContent>
            <TabsContent value="b">Content B</TabsContent>
          </Tabs>
          <Accordion type="single" collapsible>
            <AccordionItem value="1">
              <AccordionTrigger>What is this?</AccordionTrigger>
              <AccordionContent>Foundation component overview.</AccordionContent>
            </AccordionItem>
          </Accordion>
          <Pagination page={1} totalPages={6} onPageChange={() => undefined} />
        </CardContent>
      </Card>

      <div className="flex items-center gap-2">
        <Avatar><AvatarFallback>AR</AvatarFallback></Avatar>
        <span>Avatar</span>
      </div>
    </div>
  )
};

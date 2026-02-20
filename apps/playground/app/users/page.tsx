'use client';
import * as React from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button, DataTable, DataTableToolbar, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Input, Label, toast } from '@acme/ui';
import { MainShell } from '../../components/main-shell';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.string().min(2)
});

type FormValues = z.infer<typeof schema>;

export default function UsersPage() {
  const [users, setUsers] = React.useState([
    { id: 'u1', name: 'Olivia Ray', email: 'olivia@acme.com', role: 'Admin' },
    { id: 'u2', name: 'Noah Hart', email: 'noah@acme.com', role: 'Manager' },
    { id: 'u3', name: 'Ava Cruz', email: 'ava@acme.com', role: 'Editor' }
  ]);
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState('all');

  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', role: 'Editor' } });

  function onSubmit(values: FormValues) {
    setUsers((prev) => [...prev, { id: `u${prev.length + 1}`, ...values }]);
    toast.success('User created');
    form.reset();
  }

  return (
    <MainShell pathname="/users" title="Users Management" subtitle="CRUD-ready users table with modal form">
      <div className="space-y-4">
        <div className="flex justify-end">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Create user</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create user</DialogTitle>
                <DialogDescription>Add a new workspace member.</DialogDescription>
              </DialogHeader>

              <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
                <div>
                  <Label>Name</Label>
                  <Input {...form.register('name')} />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input {...form.register('email')} />
                </div>
                <div>
                  <Label>Role</Label>
                  <Input {...form.register('role')} />
                </div>
                <DialogFooter>
                  <Button type="submit">Save user</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <DataTable
          data={users.filter((user) => {
            const text = `${user.name} ${user.email} ${user.role}`.toLowerCase();
            const matchesSearch = text.includes(search.toLowerCase());
            const matchesStatus = status === 'all' || user.role.toLowerCase() === status;
            return matchesSearch && matchesStatus;
          })}
          toolbar={
            <DataTableToolbar
              search={search}
              onSearch={setSearch}
              status={status}
              onStatus={setStatus}
              statusOptions={[
                { value: 'all', label: 'All roles' },
                { value: 'admin', label: 'Admin' },
                { value: 'manager', label: 'Manager' },
                { value: 'editor', label: 'Editor' }
              ]}
              onCreate={() => toast.info('Use create user modal')}
              onExport={() => toast.success('Export started')}
            />
          }
          columns={[
            { accessorKey: 'name', header: 'Name' },
            { accessorKey: 'email', header: 'Email' },
            { accessorKey: 'role', header: 'Role' }
          ]}
        />
      </div>
    </MainShell>
  );
}

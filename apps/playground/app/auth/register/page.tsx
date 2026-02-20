'use client';
import Link from 'next/link';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from '@acme/ui';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--ds-bg))] p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create account</CardTitle>
          <CardDescription>Set up a new admin workspace.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Full name</Label>
            <Input placeholder="Olivia Ray" />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" placeholder="you@company.com" />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" />
          </div>
          <Button className="w-full">Create account</Button>
          <div className="text-sm">
            Already have an account? <Link href="/auth/login" className="text-[hsl(var(--ds-primary))]">Sign in</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';
import Link from 'next/link';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from '@acme/ui';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--ds-bg))] p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Access your dashboard workspace.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Email</Label>
            <Input type="email" placeholder="you@company.com" />
          </div>
          <div>
            <Label>Password</Label>
            <Input type="password" />
          </div>
          <Button className="w-full">Sign in</Button>
          <div className="flex justify-between text-sm">
            <Link href="/auth/forgot-password" className="text-[hsl(var(--ds-primary))]">Forgot password?</Link>
            <Link href="/auth/register" className="text-[hsl(var(--ds-primary))]">Create account</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

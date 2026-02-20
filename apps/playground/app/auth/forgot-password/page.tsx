'use client';
import Link from 'next/link';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from '@acme/ui';

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--ds-bg))] p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Forgot password</CardTitle>
          <CardDescription>We will send a reset link to your email.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Email</Label>
            <Input type="email" placeholder="you@company.com" />
          </div>
          <Button className="w-full">Send reset link</Button>
          <Link href="/auth/login" className="text-sm text-[hsl(var(--ds-primary))]">Back to sign in</Link>
        </CardContent>
      </Card>
    </div>
  );
}

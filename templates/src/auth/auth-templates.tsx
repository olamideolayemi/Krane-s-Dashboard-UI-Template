'use client';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label } from '@acme/ui';

export function LoginTemplate() {
  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Access your dashboard</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div><Label>Email</Label><Input type="email" /></div>
        <div><Label>Password</Label><Input type="password" /></div>
        <Button className="w-full">Sign in</Button>
      </CardContent>
    </Card>
  );
}

export function RegisterTemplate() {
  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Create account</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div><Label>Name</Label><Input /></div>
        <div><Label>Email</Label><Input type="email" /></div>
        <div><Label>Password</Label><Input type="password" /></div>
        <Button className="w-full">Create account</Button>
      </CardContent>
    </Card>
  );
}

export function ForgotPasswordTemplate() {
  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Forgot password</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div><Label>Email</Label><Input type="email" /></div>
        <Button className="w-full">Send reset link</Button>
      </CardContent>
    </Card>
  );
}

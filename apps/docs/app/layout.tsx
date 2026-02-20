import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto min-h-screen max-w-6xl px-6 py-8">
          <header className="mb-8 flex items-center justify-between border-b pb-4">
            <Link href="/" className="text-xl font-semibold">Admin UI Docs</Link>
            <a className="text-sm text-[hsl(var(--ds-primary))]" href="http://localhost:6006" target="_blank" rel="noreferrer">
              Open Storybook
            </a>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}

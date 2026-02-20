'use client';
import * as React from 'react';
import { UploadCloud, X } from 'lucide-react';
import { Button } from '../components/button';

type SafeFile = { name: string; size: number; type: string };

export function FileUploader({
  onFiles,
  accept = ['image/png', 'image/jpeg', 'application/pdf'],
  maxMb = 5
}: {
  onFiles?: (files: SafeFile[]) => void;
  accept?: string[];
  maxMb?: number;
}) {
  const [files, setFiles] = React.useState<SafeFile[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? [])
      .filter((file) => accept.includes(file.type))
      .filter((file) => file.size <= maxMb * 1024 * 1024)
      .map((file) => ({ name: file.name, size: file.size, type: file.type }));

    setFiles(selected);
    onFiles?.(selected);
  }

  return (
    <div className="rounded-lg border border-dashed border-[hsl(var(--ds-border))] p-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="outline" onClick={() => inputRef.current?.click()}>
          <UploadCloud className="mr-2 h-4 w-4" /> Upload files
        </Button>
        <span className="text-xs text-[hsl(var(--ds-text-muted))]">Accepted: {accept.join(', ')} up to {maxMb}MB</span>
      </div>
      <input ref={inputRef} type="file" multiple className="hidden" onChange={handleChange} />

      {files.length > 0 ? (
        <ul className="mt-3 space-y-2 text-sm">
          {files.map((file) => (
            <li key={file.name} className="flex items-center justify-between rounded-md border border-[hsl(var(--ds-border))] px-3 py-2">
              <span>
                {file.name} <span className="text-xs text-[hsl(var(--ds-text-muted))]">({Math.ceil(file.size / 1024)}KB)</span>
              </span>
              <button type="button" onClick={() => setFiles((prev) => prev.filter((item) => item.name !== file.name))}>
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

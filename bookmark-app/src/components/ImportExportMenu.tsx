import { useRef, useState } from 'react';
import type { Bookmark } from '../types';

interface Props {
  bookmarks: Bookmark[];
  onImport: (bookmarks: Bookmark[], mode: 'merge' | 'replace') => void;
}

export function ImportExportMenu({ bookmarks, onImport }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);

  function handleExport() {
    const blob = new Blob([JSON.stringify(bookmarks, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookmarks-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        if (!Array.isArray(parsed)) throw new Error('Invalid file format');
        const mode = confirm(
          'Merge imported bookmarks with existing ones?\n\nOK = Merge\nCancel = Replace all',
        )
          ? 'merge'
          : 'replace';
        onImport(parsed as Bookmark[], mode);
      } catch {
        alert('Could not read that file — expected a JSON export from this app.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-md border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
      >
        Import / Export
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-1 w-40 rounded-md border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <button
            onClick={handleExport}
            className="block w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Export JSON
          </button>
          <button
            onClick={handleImportClick}
            className="block w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Import JSON
          </button>
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

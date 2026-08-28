import { useEffect, useState, type FormEvent } from 'react';
import type { Bookmark, NewBookmarkInput } from '../types';
import { isValidUrl, normalizeUrl } from '../utils/url';

interface Props {
  initial?: Bookmark | null;
  categories: string[];
  onSave: (input: NewBookmarkInput) => void;
  onClose: () => void;
}

const emptyForm: NewBookmarkInput = {
  url: '',
  title: '',
  description: '',
  category: '',
  tags: [],
  notes: '',
};

export function BookmarkFormModal({ initial, categories, onSave, onClose }: Props) {
  const [form, setForm] = useState<NewBookmarkInput>(emptyForm);
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initial) {
      setForm({
        url: initial.url,
        title: initial.title,
        description: initial.description,
        category: initial.category,
        tags: initial.tags,
        notes: initial.notes,
      });
      setTagInput(initial.tags.join(', '));
    } else {
      setForm(emptyForm);
      setTagInput('');
    }
  }, [initial]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const url = normalizeUrl(form.url);
    if (!isValidUrl(url)) {
      setError('Please enter a valid URL.');
      return;
    }
    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onSave({
      ...form,
      url,
      title: form.title.trim() || url,
      category: form.category.trim() || 'Uncategorized',
      tags,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-lg font-semibold">
          {initial ? 'Edit bookmark' : 'Add bookmark'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm">
            URL
            <input
              autoFocus
              required
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://example.com"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Title
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="(optional — defaults to URL)"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Description
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={2}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Category
            <input
              list="category-options"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g. Development, Reading List"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
            <datalist id="category-options">
              {categories.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Tags (comma separated)
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="react, tutorial, css"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Notes
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={2}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </label>

          {error && <p className="text-sm text-rose-500">{error}</p>}

          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
            >
              {initial ? 'Save changes' : 'Add bookmark'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

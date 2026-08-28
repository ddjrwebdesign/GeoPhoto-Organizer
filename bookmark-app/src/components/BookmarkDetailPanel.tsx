import { useMemo, useState } from 'react';
import type { Bookmark } from '../types';
import { getRelatedBookmarks } from '../utils/related';
import { faviconUrl, getDomain } from '../utils/url';

interface Props {
  bookmark: Bookmark;
  allBookmarks: Bookmark[];
  onClose: () => void;
  onSelect: (id: string) => void;
  onToggleLink: (otherId: string) => void;
}

export function BookmarkDetailPanel({
  bookmark,
  allBookmarks,
  onClose,
  onSelect,
  onToggleLink,
}: Props) {
  const [linkPickerOpen, setLinkPickerOpen] = useState(false);
  const [linkQuery, setLinkQuery] = useState('');

  const related = useMemo(
    () => getRelatedBookmarks(bookmark, allBookmarks, 10),
    [bookmark, allBookmarks],
  );

  const linkCandidates = useMemo(() => {
    const q = linkQuery.toLowerCase();
    return allBookmarks
      .filter((b) => b.id !== bookmark.id)
      .filter((b) => !q || b.title.toLowerCase().includes(q) || b.url.toLowerCase().includes(q))
      .slice(0, 8);
  }, [allBookmarks, bookmark.id, linkQuery]);

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30" onClick={onClose}>
      <div
        className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="mb-4 text-sm text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        >
          ← Close
        </button>

        <div className="flex items-center gap-2">
          <img src={faviconUrl(bookmark.url)} alt="" className="h-6 w-6 rounded" />
          <h2 className="text-lg font-semibold">{bookmark.title}</h2>
        </div>
        <a
          href={bookmark.url}
          target="_blank"
          rel="noreferrer"
          className="mt-1 block truncate text-sm text-indigo-500 hover:underline dark:text-indigo-400"
        >
          {bookmark.url}
        </a>

        {bookmark.description && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            {bookmark.description}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1">
          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {bookmark.category}
          </span>
          {bookmark.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        {bookmark.notes && (
          <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            {bookmark.notes}
          </div>
        )}

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Related & linked ({related.length})</h3>
            <button
              onClick={() => setLinkPickerOpen((v) => !v)}
              className="text-xs text-indigo-500 hover:underline"
            >
              {linkPickerOpen ? 'Cancel' : '+ Link bookmark'}
            </button>
          </div>

          {linkPickerOpen && (
            <div className="mt-2 rounded-lg border border-slate-200 p-2 dark:border-slate-700">
              <input
                autoFocus
                value={linkQuery}
                onChange={(e) => setLinkQuery(e.target.value)}
                placeholder="Search bookmarks to link..."
                className="mb-2 w-full rounded-md border border-slate-300 px-2 py-1 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
              <div className="flex max-h-40 flex-col gap-1 overflow-y-auto">
                {linkCandidates.map((c) => {
                  const isLinked = bookmark.linkedIds.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      onClick={() => onToggleLink(c.id)}
                      className={`flex items-center justify-between rounded px-2 py-1 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800 ${
                        isLinked ? 'bg-indigo-50 dark:bg-indigo-950/50' : ''
                      }`}
                    >
                      <span className="truncate">{c.title}</span>
                      <span className="ml-2 shrink-0 text-xs text-slate-400">
                        {isLinked ? 'Linked ✓' : 'Link'}
                      </span>
                    </button>
                  );
                })}
                {linkCandidates.length === 0 && (
                  <p className="px-2 py-1 text-sm text-slate-400">No matches.</p>
                )}
              </div>
            </div>
          )}

          <div className="mt-3 flex flex-col gap-2">
            {related.map(({ bookmark: rel, reasons, linked }) => (
              <button
                key={rel.id}
                onClick={() => onSelect(rel.id)}
                className="rounded-lg border border-slate-200 p-2 text-left hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-2">
                  <img src={faviconUrl(rel.url)} alt="" className="h-4 w-4 rounded" />
                  <span className="truncate text-sm font-medium">{rel.title}</span>
                  {linked && (
                    <span className="ml-auto shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-xs text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                      linked
                    </span>
                  )}
                </div>
                <div className="truncate text-xs text-slate-400">{getDomain(rel.url)}</div>
                <div className="mt-1 text-xs text-slate-400">{reasons.join(' · ')}</div>
              </button>
            ))}
            {related.length === 0 && (
              <p className="text-sm text-slate-400">
                No related bookmarks yet — add shared tags, a category, or link one manually.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

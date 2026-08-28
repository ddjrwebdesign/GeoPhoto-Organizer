import type { Bookmark } from '../types';
import { faviconUrl, getDomain } from '../utils/url';

interface Props {
  bookmark: Bookmark;
  connections: number;
  onOpen: () => void;
  onToggleFavorite: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function BookmarkCard({
  bookmark,
  connections,
  onOpen,
  onToggleFavorite,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="group flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-2">
        <button
          onClick={onOpen}
          className="flex min-w-0 items-center gap-2 text-left"
          title={bookmark.title}
        >
          <img
            src={faviconUrl(bookmark.url)}
            alt=""
            className="h-5 w-5 shrink-0 rounded"
            onError={(e) => {
              (e.target as HTMLImageElement).style.visibility = 'hidden';
            }}
          />
          <span className="truncate font-medium text-slate-900 dark:text-slate-100">
            {bookmark.title || getDomain(bookmark.url)}
          </span>
        </button>
        <button
          onClick={onToggleFavorite}
          className={`shrink-0 text-lg leading-none ${
            bookmark.favorite ? 'text-amber-400' : 'text-slate-300 hover:text-amber-300 dark:text-slate-700'
          }`}
          title={bookmark.favorite ? 'Unfavorite' : 'Favorite'}
        >
          {bookmark.favorite ? '★' : '☆'}
        </button>
      </div>

      <a
        href={bookmark.url}
        target="_blank"
        rel="noreferrer"
        className="truncate text-xs text-indigo-500 hover:underline dark:text-indigo-400"
      >
        {getDomain(bookmark.url)}
      </a>

      {bookmark.description && (
        <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
          {bookmark.description}
        </p>
      )}

      {bookmark.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {bookmark.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-1 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
        <span className="rounded bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
          {bookmark.category}
        </span>
        <span>{connections > 0 ? `${connections} related` : ''}</span>
      </div>

      <div className="mt-1 flex gap-2 opacity-0 transition group-hover:opacity-100">
        <button
          onClick={onEdit}
          className="flex-1 rounded-md border border-slate-200 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="flex-1 rounded-md border border-slate-200 py-1 text-xs text-rose-500 hover:bg-rose-50 dark:border-slate-700 dark:hover:bg-rose-950"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

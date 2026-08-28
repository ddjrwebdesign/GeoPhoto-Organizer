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

export function BookmarkListRow({
  bookmark,
  connections,
  onOpen,
  onToggleFavorite,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-2 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900">
      <img
        src={faviconUrl(bookmark.url)}
        alt=""
        className="h-4 w-4 shrink-0 rounded"
        onError={(e) => {
          (e.target as HTMLImageElement).style.visibility = 'hidden';
        }}
      />
      <button onClick={onOpen} className="min-w-0 flex-1 truncate text-left text-sm font-medium">
        {bookmark.title || getDomain(bookmark.url)}
      </button>
      <span className="hidden w-40 shrink-0 truncate text-xs text-slate-400 sm:block">
        {getDomain(bookmark.url)}
      </span>
      <span className="hidden shrink-0 rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500 md:block dark:bg-slate-800 dark:text-slate-400">
        {bookmark.category}
      </span>
      <span className="hidden w-16 shrink-0 text-xs text-slate-400 lg:block">
        {connections > 0 ? `${connections} related` : ''}
      </span>
      <button
        onClick={onToggleFavorite}
        className={`shrink-0 ${bookmark.favorite ? 'text-amber-400' : 'text-slate-300 dark:text-slate-700'}`}
      >
        {bookmark.favorite ? '★' : '☆'}
      </button>
      <button
        onClick={onEdit}
        className="shrink-0 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
      >
        Edit
      </button>
      <button onClick={onDelete} className="shrink-0 text-xs text-rose-500 hover:text-rose-700">
        Delete
      </button>
    </div>
  );
}

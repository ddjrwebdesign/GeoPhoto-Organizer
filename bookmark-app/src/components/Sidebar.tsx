interface Props {
  categories: string[];
  allTags: string[];
  selectedCategory: string | null;
  selectedTags: string[];
  favoritesOnly: boolean;
  onSelectCategory: (c: string | null) => void;
  onToggleTag: (t: string) => void;
  onToggleFavoritesOnly: () => void;
  onClearFilters: () => void;
  totalCount: number;
}

export function Sidebar({
  categories,
  allTags,
  selectedCategory,
  selectedTags,
  favoritesOnly,
  onSelectCategory,
  onToggleTag,
  onToggleFavoritesOnly,
  onClearFilters,
  totalCount,
}: Props) {
  const hasFilters = selectedCategory || selectedTags.length > 0 || favoritesOnly;

  return (
    <aside className="flex w-full shrink-0 flex-col gap-6 border-slate-200 p-4 sm:w-56 sm:border-r dark:border-slate-800">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Filters
          </h3>
          {hasFilters && (
            <button
              onClick={onClearFilters}
              className="text-xs text-indigo-500 hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <button
          onClick={onToggleFavoritesOnly}
          className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm ${
            favoritesOnly
              ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
              : 'hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          ★ Favorites
        </button>
        <button
          onClick={() => onSelectCategory(null)}
          className={`mt-1 flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm ${
            !selectedCategory
              ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
              : 'hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          All bookmarks
          <span className="text-xs text-slate-400">{totalCount}</span>
        </button>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Categories
        </h3>
        <div className="flex flex-col gap-0.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onSelectCategory(c === selectedCategory ? null : c)}
              className={`rounded-md px-2 py-1.5 text-left text-sm ${
                selectedCategory === c
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {c}
            </button>
          ))}
          {categories.length === 0 && (
            <p className="px-2 text-sm text-slate-400">No categories yet.</p>
          )}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Tags
        </h3>
        <div className="flex flex-wrap gap-1">
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => onToggleTag(t)}
              className={`rounded-full px-2 py-0.5 text-xs ${
                selectedTags.includes(t)
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              #{t}
            </button>
          ))}
          {allTags.length === 0 && <p className="text-sm text-slate-400">No tags yet.</p>}
        </div>
      </div>
    </aside>
  );
}

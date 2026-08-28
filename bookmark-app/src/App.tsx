import { useEffect, useMemo, useState } from 'react';
import { BookmarkProvider, useBookmarks } from './store/BookmarkContext';
import { Sidebar } from './components/Sidebar';
import { BookmarkCard } from './components/BookmarkCard';
import { BookmarkListRow } from './components/BookmarkListRow';
import { BookmarkFormModal } from './components/BookmarkFormModal';
import { BookmarkDetailPanel } from './components/BookmarkDetailPanel';
import { ImportExportMenu } from './components/ImportExportMenu';
import { GraphView } from './components/GraphView';
import { connectionCount } from './utils/related';
import type { Bookmark, SortOption, ViewMode } from './types';

function useDarkMode() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('bookmark-app:dark');
    if (stored) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('bookmark-app:dark', String(dark));
  }, [dark]);

  return { dark, setDark };
}

function AppContent() {
  const {
    bookmarks,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    toggleFavorite,
    toggleLink,
    importBookmarks,
    categories,
    allTags,
  } = useBookmarks();

  const { dark, setDark } = useDarkMode();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('newest');
  const [view, setView] = useState<ViewMode>('grid');

  const [formOpen, setFormOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);
  const [detailId, setDetailId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let result = bookmarks.filter((b) => {
      if (selectedCategory && b.category !== selectedCategory) return false;
      if (favoritesOnly && !b.favorite) return false;
      if (selectedTags.length > 0 && !selectedTags.every((t) => b.tags.includes(t))) return false;
      if (q) {
        const hay = `${b.title} ${b.url} ${b.description} ${b.notes} ${b.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sort) {
        case 'oldest':
          return a.createdAt - b.createdAt;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'connections':
          return connectionCount(b, bookmarks) - connectionCount(a, bookmarks);
        case 'newest':
        default:
          return b.createdAt - a.createdAt;
      }
    });

    return result;
  }, [bookmarks, search, selectedCategory, selectedTags, favoritesOnly, sort]);

  const detailBookmark = detailId ? bookmarks.find((b) => b.id === detailId) ?? null : null;

  function toggleTag(tag: string) {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  function clearFilters() {
    setSelectedCategory(null);
    setSelectedTags([]);
    setFavoritesOnly(false);
  }

  function handleSave(input: Parameters<typeof addBookmark>[0]) {
    if (editingBookmark) {
      updateBookmark(editingBookmark.id, input);
    } else {
      addBookmark(input);
    }
    setFormOpen(false);
    setEditingBookmark(null);
  }

  function handleDelete(id: string) {
    if (confirm('Delete this bookmark? This cannot be undone.')) {
      deleteBookmark(id);
      if (detailId === id) setDetailId(null);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <h1 className="mr-2 text-lg font-bold">🔖 Bookmarks</h1>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, url, tags, notes..."
          className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="rounded-md border border-slate-300 px-2 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title">Title A-Z</option>
          <option value="connections">Most connected</option>
        </select>
        <div className="flex rounded-md border border-slate-300 dark:border-slate-700">
          {(['grid', 'list', 'graph'] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-2 text-sm capitalize first:rounded-l-md last:rounded-r-md ${
                view === v
                  ? 'bg-indigo-600 text-white'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <ImportExportMenu bookmarks={bookmarks} onImport={importBookmarks} />
        <button
          onClick={() => setDark(!dark)}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700"
          title="Toggle dark mode"
        >
          {dark ? '☀️' : '🌙'}
        </button>
        <button
          onClick={() => {
            setEditingBookmark(null);
            setFormOpen(true);
          }}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + Add bookmark
        </button>
      </header>

      <div className="flex flex-1 flex-col sm:flex-row">
        <Sidebar
          categories={categories}
          allTags={allTags}
          selectedCategory={selectedCategory}
          selectedTags={selectedTags}
          favoritesOnly={favoritesOnly}
          onSelectCategory={setSelectedCategory}
          onToggleTag={toggleTag}
          onToggleFavoritesOnly={() => setFavoritesOnly((v) => !v)}
          onClearFilters={clearFilters}
          totalCount={bookmarks.length}
        />

        <main className="flex-1 p-4">
          {bookmarks.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-2 text-slate-400">
              <p className="text-lg">No bookmarks yet.</p>
              <button
                onClick={() => setFormOpen(true)}
                className="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
              >
                Add your first bookmark
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-slate-400">No bookmarks match your filters.</p>
          ) : view === 'graph' ? (
            <GraphView bookmarks={filtered} onSelect={setDetailId} />
          ) : view === 'grid' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((b) => (
                <BookmarkCard
                  key={b.id}
                  bookmark={b}
                  connections={connectionCount(b, bookmarks)}
                  onOpen={() => setDetailId(b.id)}
                  onToggleFavorite={() => toggleFavorite(b.id)}
                  onEdit={() => {
                    setEditingBookmark(b);
                    setFormOpen(true);
                  }}
                  onDelete={() => handleDelete(b.id)}
                />
              ))}
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              {filtered.map((b) => (
                <BookmarkListRow
                  key={b.id}
                  bookmark={b}
                  connections={connectionCount(b, bookmarks)}
                  onOpen={() => setDetailId(b.id)}
                  onToggleFavorite={() => toggleFavorite(b.id)}
                  onEdit={() => {
                    setEditingBookmark(b);
                    setFormOpen(true);
                  }}
                  onDelete={() => handleDelete(b.id)}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {formOpen && (
        <BookmarkFormModal
          initial={editingBookmark}
          categories={categories}
          onSave={handleSave}
          onClose={() => {
            setFormOpen(false);
            setEditingBookmark(null);
          }}
        />
      )}

      {detailBookmark && (
        <BookmarkDetailPanel
          bookmark={detailBookmark}
          allBookmarks={bookmarks}
          onClose={() => setDetailId(null)}
          onSelect={setDetailId}
          onToggleLink={(otherId) => toggleLink(detailBookmark.id, otherId)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BookmarkProvider>
      <AppContent />
    </BookmarkProvider>
  );
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Bookmark, NewBookmarkInput } from '../types';
import { loadBookmarks, saveBookmarks } from './storage';

interface BookmarkContextValue {
  bookmarks: Bookmark[];
  addBookmark: (input: NewBookmarkInput) => Bookmark;
  updateBookmark: (id: string, input: NewBookmarkInput) => void;
  deleteBookmark: (id: string) => void;
  toggleFavorite: (id: string) => void;
  toggleLink: (idA: string, idB: string) => void;
  importBookmarks: (bookmarks: Bookmark[], mode: 'merge' | 'replace') => void;
  categories: string[];
  allTags: string[];
}

const BookmarkContext = createContext<BookmarkContextValue | null>(null);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => loadBookmarks());

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  const addBookmark = useCallback((input: NewBookmarkInput): Bookmark => {
    const now = Date.now();
    const bookmark: Bookmark = {
      id: uuidv4(),
      url: input.url,
      title: input.title,
      description: input.description,
      category: input.category || 'Uncategorized',
      tags: input.tags,
      notes: input.notes,
      favorite: false,
      linkedIds: [],
      createdAt: now,
      updatedAt: now,
    };
    setBookmarks((prev) => [bookmark, ...prev]);
    return bookmark;
  }, []);

  const updateBookmark = useCallback((id: string, input: NewBookmarkInput) => {
    setBookmarks((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              url: input.url,
              title: input.title,
              description: input.description,
              category: input.category || 'Uncategorized',
              tags: input.tags,
              notes: input.notes,
              updatedAt: Date.now(),
            }
          : b,
      ),
    );
  }, []);

  const deleteBookmark = useCallback((id: string) => {
    setBookmarks((prev) =>
      prev
        .filter((b) => b.id !== id)
        .map((b) => ({ ...b, linkedIds: b.linkedIds.filter((l) => l !== id) })),
    );
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setBookmarks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, favorite: !b.favorite } : b)),
    );
  }, []);

  const toggleLink = useCallback((idA: string, idB: string) => {
    setBookmarks((prev) =>
      prev.map((b) => {
        if (b.id === idA) {
          const has = b.linkedIds.includes(idB);
          return {
            ...b,
            linkedIds: has ? b.linkedIds.filter((l) => l !== idB) : [...b.linkedIds, idB],
          };
        }
        if (b.id === idB) {
          const has = b.linkedIds.includes(idA);
          return {
            ...b,
            linkedIds: has ? b.linkedIds.filter((l) => l !== idA) : [...b.linkedIds, idA],
          };
        }
        return b;
      }),
    );
  }, []);

  const importBookmarks = useCallback((incoming: Bookmark[], mode: 'merge' | 'replace') => {
    setBookmarks((prev) => {
      if (mode === 'replace') return incoming;
      const existingIds = new Set(prev.map((b) => b.id));
      const deduped = incoming.filter((b) => !existingIds.has(b.id));
      return [...deduped, ...prev];
    });
  }, []);

  const categories = useMemo(() => {
    const set = new Set(bookmarks.map((b) => b.category || 'Uncategorized'));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [bookmarks]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    bookmarks.forEach((b) => b.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [bookmarks]);

  const value = useMemo(
    () => ({
      bookmarks,
      addBookmark,
      updateBookmark,
      deleteBookmark,
      toggleFavorite,
      toggleLink,
      importBookmarks,
      categories,
      allTags,
    }),
    [
      bookmarks,
      addBookmark,
      updateBookmark,
      deleteBookmark,
      toggleFavorite,
      toggleLink,
      importBookmarks,
      categories,
      allTags,
    ],
  );

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
}

export function useBookmarks(): BookmarkContextValue {
  const ctx = useContext(BookmarkContext);
  if (!ctx) throw new Error('useBookmarks must be used within a BookmarkProvider');
  return ctx;
}

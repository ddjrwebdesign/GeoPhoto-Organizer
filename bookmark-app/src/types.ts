export interface Bookmark {
  id: string;
  url: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  notes: string;
  favorite: boolean;
  linkedIds: string[];
  createdAt: number;
  updatedAt: number;
}

export type NewBookmarkInput = Pick<
  Bookmark,
  'url' | 'title' | 'description' | 'category' | 'tags' | 'notes'
>;

export interface RelatedBookmark {
  bookmark: Bookmark;
  score: number;
  reasons: string[];
  linked: boolean;
}

export type SortOption = 'newest' | 'oldest' | 'title' | 'connections';
export type ViewMode = 'grid' | 'list' | 'graph';

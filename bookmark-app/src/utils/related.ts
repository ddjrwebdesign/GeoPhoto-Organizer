import type { Bookmark, RelatedBookmark } from '../types';
import { getDomain } from './url';

const TAG_WEIGHT = 3;
const CATEGORY_WEIGHT = 2;
const DOMAIN_WEIGHT = 4;
const LINK_BONUS = 100;

export function getRelatedBookmarks(
  target: Bookmark,
  all: Bookmark[],
  limit = 6,
): RelatedBookmark[] {
  const targetTags = new Set(target.tags.map((t) => t.toLowerCase()));
  const targetDomain = getDomain(target.url);
  const linkedSet = new Set(target.linkedIds);

  const scored: RelatedBookmark[] = all
    .filter((b) => b.id !== target.id)
    .map((b) => {
      const reasons: string[] = [];
      let score = 0;
      const linked = linkedSet.has(b.id);

      if (linked) {
        score += LINK_BONUS;
        reasons.push('Manually linked');
      }

      const sharedTags = b.tags.filter((t) => targetTags.has(t.toLowerCase()));
      if (sharedTags.length > 0) {
        score += sharedTags.length * TAG_WEIGHT;
        reasons.push(`Shares tag${sharedTags.length > 1 ? 's' : ''}: ${sharedTags.join(', ')}`);
      }

      if (target.category && b.category === target.category) {
        score += CATEGORY_WEIGHT;
        reasons.push(`Same category: ${b.category}`);
      }

      if (targetDomain && getDomain(b.url) === targetDomain) {
        score += DOMAIN_WEIGHT;
        reasons.push(`Same site: ${targetDomain}`);
      }

      return { bookmark: b, score, reasons, linked };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit);
}

export function connectionCount(target: Bookmark, all: Bookmark[]): number {
  return getRelatedBookmarks(target, all, Infinity).length;
}

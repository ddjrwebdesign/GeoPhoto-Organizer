import { useEffect, useMemo, useRef, useState } from 'react';
import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from 'd3-force';
import type { Bookmark } from '../types';
import { getRelatedBookmarks } from '../utils/related';
import { faviconUrl } from '../utils/url';

interface Props {
  bookmarks: Bookmark[];
  onSelect: (id: string) => void;
}

interface Node extends SimulationNodeDatum {
  id: string;
  bookmark: Bookmark;
}

interface Link extends SimulationLinkDatum<Node> {
  linked: boolean;
  score: number;
}

const CATEGORY_COLORS = [
  '#6366f1',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
  '#06b6d4',
  '#a855f7',
  '#ef4444',
  '#84cc16',
];

function colorForCategory(category: string, categories: string[]): string {
  const idx = categories.indexOf(category);
  return CATEGORY_COLORS[idx % CATEGORY_COLORS.length] ?? '#94a3b8';
}

export function GraphView({ bookmarks, onSelect }: Props) {
  const width = 900;
  const height = 600;
  const [nodes, setNodes] = useState<Node[]>([]);
  const [links, setLinks] = useState<Link[]>([]);
  const tickRef = useRef(0);

  const categories = useMemo(
    () => Array.from(new Set(bookmarks.map((b) => b.category))).sort(),
    [bookmarks],
  );

  useEffect(() => {
    const simNodes: Node[] = bookmarks.map((b) => ({ id: b.id, bookmark: b }));
    const seen = new Set<string>();
    const simLinks: Link[] = [];

    bookmarks.forEach((b) => {
      const related = getRelatedBookmarks(b, bookmarks, 4);
      related.forEach((r) => {
        const key = [b.id, r.bookmark.id].sort().join('::');
        if (seen.has(key)) return;
        seen.add(key);
        simLinks.push({ source: b.id, target: r.bookmark.id, linked: r.linked, score: r.score });
      });
    });

    const simulation = forceSimulation<Node>(simNodes)
      .force(
        'link',
        forceLink<Node, Link>(simLinks)
          .id((d) => d.id)
          .distance(90)
          .strength(0.3),
      )
      .force('charge', forceManyBody().strength(-220))
      .force('center', forceCenter(width / 2, height / 2))
      .force('collide', forceCollide(28))
      .stop();

    simulation.tick(150);
    tickRef.current += 1;
    setNodes([...simNodes]);
    setLinks([...simLinks]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookmarks]);

  if (bookmarks.length === 0) {
    return (
      <div className="flex h-96 items-center justify-center text-slate-400">
        No bookmarks to visualize yet.
      </div>
    );
  }

  return (
    <div className="overflow-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <svg width={width} height={height} className="min-w-full">
        <g>
          {links.map((l, i) => {
            const s = l.source as Node;
            const t = l.target as Node;
            if (typeof s !== 'object' || typeof t !== 'object') return null;
            return (
              <line
                key={i}
                x1={s.x}
                y1={s.y}
                x2={t.x}
                y2={t.y}
                stroke={l.linked ? '#6366f1' : '#cbd5e1'}
                strokeWidth={l.linked ? 2 : 1}
                strokeOpacity={l.linked ? 0.8 : 0.5}
              />
            );
          })}
        </g>
        <g>
          {nodes.map((n) => (
            <g
              key={n.id}
              transform={`translate(${n.x ?? 0}, ${n.y ?? 0})`}
              className="cursor-pointer"
              onClick={() => onSelect(n.id)}
            >
              <circle
                r={16}
                fill={colorForCategory(n.bookmark.category, categories)}
                fillOpacity={0.15}
                stroke={colorForCategory(n.bookmark.category, categories)}
                strokeWidth={2}
              />
              <clipPath id={`clip-${n.id}`}>
                <circle r={9} />
              </clipPath>
              <image
                href={faviconUrl(n.bookmark.url)}
                x={-9}
                y={-9}
                width={18}
                height={18}
                clipPath={`url(#clip-${n.id})`}
              />
              <text
                y={30}
                textAnchor="middle"
                fontSize={10}
                fill="currentColor"
                className="pointer-events-none select-none text-slate-500 dark:text-slate-400"
              >
                {n.bookmark.title.length > 16
                  ? `${n.bookmark.title.slice(0, 16)}…`
                  : n.bookmark.title}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className="flex flex-wrap gap-3 border-t border-slate-100 p-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        {categories.map((c) => (
          <span key={c} className="flex items-center gap-1">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colorForCategory(c, categories) }}
            />
            {c}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1">
          <span className="h-0.5 w-4 bg-indigo-500" /> manually linked
        </span>
        <span className="flex items-center gap-1">
          <span className="h-0.5 w-4 bg-slate-300" /> auto-related
        </span>
      </div>
    </div>
  );
}

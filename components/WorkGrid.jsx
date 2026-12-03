'use client';
import { useState } from 'react';
import { WorkCard } from './ui';
import { works } from '@/lib/site';

export default function WorkGrid() {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...new Set(works.map(w => w.cat))];
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {cats.map(c => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid two">{works.filter(w => cat === 'All' || w.cat === cat).map(w => <WorkCard key={w.title} w={w} />)}</div>
    </>
  );
}

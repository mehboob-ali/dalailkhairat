import React, { useState } from 'react';
import Part1 from './components/Part1';
import Part2 from './components/Part2';
import Part3 from './components/Part3';
import Part4 from './components/Part4';
import Part5 from './components/Part5';
import Part6 from './components/Part6';

export default function App() {
  const [activePart, setActivePart] = useState(1);

  const parts = [
    { id: 1, name: 'Part 1: Asmā’ Allāh al-Ḥusnā', pages: '1 — 16' },
    { id: 2, name: 'Part 2: Asmā’ an-Nabī ﷺ & Du‘ā', pages: '17 — 37' },
    { id: 3, name: 'Part 3: Ḥizb 1 (Mon) & 2 (Tue)', pages: '38 — 83' },
    { id: 4, name: 'Part 4: Ḥizb 3 (Wed) & 4 (Thu)', pages: '84 — 133' },
    { id: 5, name: 'Part 5: Ḥizb 5 (Fri) & 6 (Sat)', pages: '134 — 188' },
    { id: 6, name: 'Part 6: Ḥizb 7 (Sun), 8 & Khātimah', pages: '189 — 237' },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col items-center">
      <header className="sticky top-0 z-50 w-full bg-stone-900/95 backdrop-blur border-b border-stone-800 p-3 shadow-2xl flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8">
        <div>
          <h1 className="text-amber-500 font-cinzel font-bold text-lg sm:text-xl">Dala'il al-Khayrat</h1>
          <p className="text-[11px] text-stone-400">Arabic Script with Interlinear Roman Urdu Translation</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {parts.map(p => (
            <button
              key={p.id}
              onClick={() => setActivePart(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activePart === p.id
                  ? 'bg-amber-600 text-stone-950 shadow-md'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              Part {p.id}
            </button>
          ))}
        </div>
      </header>

      <div className="py-2 text-stone-400 text-xs font-cinzel">
        Currently Viewing: <span className="text-amber-400 font-semibold">{parts[activePart - 1].name} ({parts[activePart - 1].pages})</span>
      </div>

      <main className="w-full pb-16">
        {activePart === 1 && <Part1 />}
        {activePart === 2 && <Part2 />}
        {activePart === 3 && <Part3 />}
        {activePart === 4 && <Part4 />}
        {activePart === 5 && <Part5 />}
        {activePart === 6 && <Part6 />}
      </main>
    </div>
  );
}

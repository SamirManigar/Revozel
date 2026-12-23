'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useRevozelStore } from '@/context/RevozelStoreContext';
import { RevozelCreatorCard } from '@/components/marketplace/RevozelCreatorCard';

export function CreatorsDirectoryClient() {
  const { creators, getProductsByCreator } = useRevozelStore();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return creators;
    return creators.filter((c) =>
      [c.storeName, c.name, c.handle, c.headline, ...c.skills, ...c.specialties]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [creators, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#E0E2D6] bg-[#F3EEE8] px-6 py-8 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">
          Independent Makers
        </p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold tracking-tight text-[#244C3B] sm:text-4xl">
          Creator Storefronts
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#657367] sm:text-base">
          Explore personal websites and digital storefronts built by systems architects,
          AI engineers, developers, 3D artists, and educators.
        </p>

        <div className="relative mt-6 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#657367]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search creators by name, skill, or specialty..."
            className="w-full rounded-lg border border-[#CDD5C9] bg-[#FFFEFA] py-2.5 pl-10 pr-4 text-sm text-[#24352B] placeholder:text-[#879187] focus:border-[#17645F] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((creator) => (
          <RevozelCreatorCard
            key={creator.id}
            creator={creator}
            productCount={getProductsByCreator(creator.handle).length}
          />
        ))}
      </div>
    </div>
  );
}

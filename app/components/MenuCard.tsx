'use client';

import Image from 'next/image';
import { Leaf, Flame } from 'lucide-react';
import { MenuItem } from '@/types/menu';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <div className="group relative bg-zinc-900 rounded-lg overflow-hidden border border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-xl hover:shadow-gold/10 hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60" />
        {item.featured && (
          <div className="absolute top-3 right-3 bg-gold text-black text-xs font-bold px-3 py-1 rounded-full">
            Populaire
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-white group-hover:text-gold transition-colors">
            {item.name}
          </h3>
          <span className="text-gold font-bold text-lg ml-2 flex-shrink-0">
            {item.price} DH
          </span>
        </div>

        {item.description && (
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {item.description}
          </p>
        )}

        <div className="flex items-center gap-2">
          {item.vegetarian && (
            <span className="inline-flex items-center space-x-1 text-green-500 text-xs">
              <Leaf className="w-3 h-3" />
              <span>Végétarien</span>
            </span>
          )}
          {item.spicy && (
            <span className="inline-flex items-center space-x-1 text-red-500 text-xs">
              <Flame className="w-3 h-3" />
              <span>Épicé</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

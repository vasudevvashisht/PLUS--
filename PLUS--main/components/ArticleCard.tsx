
import React from 'react';
import { type Article } from '../types';

interface ArticleCardProps {
  item: Article;
  onCardClick: (item: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ item, onCardClick }) => {
  return (
    <div 
      className="group cursor-pointer"
      onClick={() => onCardClick(item)}
    >
      <div className="overflow-hidden">
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </div>
      <div className="pt-4">
        <p className="text-sm text-black/60 uppercase tracking-widest">{item.artist}</p>
        <h3 className="text-xl font-bold mt-1 group-hover:underline">{item.title}</h3>
        <p className="text-xs text-black/60 mt-2">{item.date}</p>
      </div>
    </div>
  );
};

export default ArticleCard;
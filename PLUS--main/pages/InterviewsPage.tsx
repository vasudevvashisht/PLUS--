import React, { useMemo } from 'react';
import { MOCK_NEWS } from '../constants';

const InterviewsPage: React.FC = () => {
  
  const sortedNews = useMemo(() => {
    // Sort news from newest to oldest
    return [...MOCK_NEWS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  const latestArticle = sortedNews[0];
  const olderArticles = sortedNews.slice(1);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold uppercase tracking-tighter">Interviews</h1>
      </header>

      {sortedNews.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Latest Article - Highlighted */}
          {latestArticle && (
            <div className="md:col-span-2 group cursor-pointer" role="article">
              <div className="relative overflow-hidden w-full h-[60vh] bg-neutral-100">
                <img
                  src={latestArticle.imageUrl}
                  alt={latestArticle.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/60 to-transparent" aria-hidden="true"></div>
                <div className="absolute bottom-0 left-0 p-6 md:p-10 text-black w-full md:w-2/3">
                  <p className="text-sm text-black/80 uppercase tracking-widest">{latestArticle.artist}</p>
                  <h2 className="text-3xl md:text-5xl font-bold mt-2 leading-tight">{latestArticle.title}</h2>
                  <p className="text-xs text-black/60 mt-4">{latestArticle.date}</p>
                </div>
              </div>
            </div>
          )}

          {/* Older Articles */}
          {olderArticles.map((article) => (
            <div key={article.id} className="group cursor-pointer" role="article">
              <div className="bg-neutral-100 overflow-hidden">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
              </div>
              <div className="pt-4">
                <p className="text-sm text-black/60 uppercase tracking-widest">{article.artist}</p>
                <h3 className="text-xl font-bold mt-1 group-hover:underline">{article.title}</h3>
                <p className="text-xs text-black/60 mt-2">{article.date}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InterviewsPage;
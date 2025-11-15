
import React from 'react';
import type { Article } from '../types';

interface NewsCardProps {
  article: Article;
}

const CategoryBadge: React.FC<{ category: string }> = ({ category }) => {
  const colors: { [key: string]: string } = {
    Technology: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    Health: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    Sports: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    World: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    Business: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300',
  };
  const colorClass = colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  
  return (
    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${colorClass}`}>
      {category}
    </span>
  );
};


const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 ease-in-out hover:shadow-2xl flex flex-col">
      <img className="h-56 w-full object-cover" src={article.imageUrl} alt={article.title} />
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <CategoryBadge category={article.category} />
          <p className="text-sm text-gray-500 dark:text-gray-400">{formattedDate}</p>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight flex-grow">
          {article.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-4">
          {article.summary}
        </p>
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            منبع: <span className="font-semibold">{article.source}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;

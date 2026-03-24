import { articles } from '@/data/articles';
import { notFound } from 'next/navigation';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function ArticlePage({ params }: { params: { id: string } }) {
  const articleId = parseInt(params.id);
  const article = articles.find((article) => article.id === articleId);

  if (!article) {
    notFound();
  }

  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {article.title}
          </h1>
          <p className="text-gray-400 text-sm mb-6">{article.date}</p>
          
          <div className="mb-8 overflow-hidden rounded-lg bg-gray-800">
            <ImageWithFallback
              src={article.image}
              alt={article.title}
              className="w-full h-80 object-cover transition-transform duration-500 hover:scale-105"
              fallbackSeed={article.id === 1 ? 'footballstadiumnight' : 
                         article.id === 2 ? 'footballstadiumfloodlights' : 
                         article.id === 3 ? 'footballstadiumpress' : 
                         article.id === 4 ? 'footballstadiumtactics' : 
                         article.id === 5 ? 'footballstadiuminternational' : 'footballstadiumitalian'}
              fallbackSize="1200/675"
            />
          </div>
          
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-300 text-lg mb-6">
              {article.description}
            </p>
            <p className="text-gray-300">
              {article.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

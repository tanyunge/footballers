export default function About() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 border-l-4 border-football-green pl-4">
          About Footballers
        </h1>
        
        <div className="space-y-8">
          <section className="bg-gray-900 border border-gray-800 p-8">
            <p className="text-lg text-gray-300 leading-relaxed">
              We focus on delivering concise football news, match updates, and insights for global fans.
            </p>
          </section>
          
          <section className="bg-gray-900 border border-gray-800 p-8">
            <p className="text-lg text-gray-300 leading-relaxed">
              Dedicated to covering football stories, match developments, and key moments across major leagues.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';

export default function Home() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-football-dark-green via-football-green to-football-black py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-8 border-white animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full border-8 border-white animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-8 border-white animate-pulse delay-2000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-block mb-6">
              <div className="bg-football-green text-white px-4 py-1 rounded-full text-sm font-medium">
                Latest Football Coverage
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Football Insights & Global Match Coverage
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Connecting Football Lovers Worldwide
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/worldcup" 
                className="bg-football-green hover:bg-football-light-green text-white px-6 py-3 rounded-full font-medium transition-colors duration-200 flex items-center"
              >
                <span className="mr-2">🏆</span> World Cup Hub
              </Link>
              <Link 
                href="/about" 
                className="bg-transparent border border-football-green text-football-green hover:bg-football-green hover:text-white px-6 py-3 rounded-full font-medium transition-colors duration-200 flex items-center"
              >
                <span className="mr-2">ℹ️</span> About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Power of Football Section */}
      <section className="py-16 bg-football-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">The Power of Football</h2>
            <p className="text-gray-400">Key statistics that highlight the global impact of football</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-900 border border-gray-800 p-8 text-center hover:border-football-green transition-colors duration-300">
              <div className="text-4xl font-bold text-football-green mb-2">5B+</div>
              <div className="text-white font-semibold">Global Football Fans</div>
            </div>
            <div className="bg-gray-900 border border-gray-800 p-8 text-center hover:border-football-green transition-colors duration-300">
              <div className="text-4xl font-bold text-football-green mb-2">4</div>
              <div className="text-white font-semibold">Year World Cup Cycle</div>
            </div>
            <div className="bg-gray-900 border border-gray-800 p-8 text-center hover:border-football-green transition-colors duration-300">
              <div className="text-4xl font-bold text-football-green mb-2">200+</div>
              <div className="text-white font-semibold">Countries with Football Interest</div>
            </div>
            <div className="bg-gray-900 border border-gray-800 p-8 text-center hover:border-football-green transition-colors duration-300">
              <div className="text-4xl font-bold text-football-green mb-2">#1</div>
              <div className="text-white font-semibold">Most Watched Sport Globally</div>
            </div>
          </div>
        </div>
      </section>

      {/* World Cup Section */}
      <section className="py-16 bg-football-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
              <div className="mb-4">
                <span className="inline-block bg-yellow-500 text-football-black font-bold px-4 py-1 rounded-full text-sm uppercase tracking-wider">
                  2026 FIFA World Cup™
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                World Cup Hub
              </h2>
              <p className="text-gray-400 mb-6">
                Explore the glorious history of the World Cup, team information, and the latest updates on the 2026 US-Canada-Mexico World Cup. Get complete team profiles, historical results, and fascinating facts.
              </p>
              <Link 
                href="/worldcup" 
                className="bg-football-green hover:bg-football-light-green text-white px-6 py-3 rounded-full font-medium transition-colors duration-200 inline-flex items-center"
              >
                Visit World Cup Hub
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
            <div className="md:w-1/2">
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-football-green to-football-dark-green rounded-lg overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-6xl">⚽</span>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-yellow-500 text-football-black font-bold px-4 py-2 rounded-lg">
                  2026
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-football-dark-green to-football-green rounded-lg p-8 md:p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Ready for Football's Biggest Moments?</h2>
              <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
                Get the latest football news, match updates, and insights delivered directly to you
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link 
                  href="/" 
                  className="bg-white text-football-green hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition-colors duration-200 flex items-center justify-center"
                >
                  <span className="mr-2">⚽</span> Explore Coverage
                </Link>
                <Link 
                  href="/contact" 
                  className="bg-transparent border border-white text-white hover:bg-white hover:text-football-green px-8 py-3 rounded-full font-medium transition-colors duration-200 flex items-center justify-center"
                >
                  <span className="mr-2">📧</span> Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

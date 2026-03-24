export default function Contact() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 border-l-4 border-football-green pl-4">
          Contact Us
        </h1>
        
        <section className="bg-gray-900 border border-gray-800 p-8">
          <h2 className="text-2xl font-semibold text-white mb-6">Get in Touch</h2>
          <p className="text-gray-300 mb-4">
            For inquiries, feedback, or partnership opportunities, please reach out to us via email.
          </p>
          <div className="mt-6">
            <a 
              href="mailto:contact@footballers.com" 
              className="inline-flex items-center text-football-green hover:text-white transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              contact@footballers.com
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

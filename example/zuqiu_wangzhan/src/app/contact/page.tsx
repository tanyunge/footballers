"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Section, SectionContainer, Card, Breadcrumb } from "@/components/ui";
import { Mail, MapPin, Send, CheckCircle, Loader2 } from "lucide-react";
import { inquiryTypes, budgetRanges, siteConfig } from "@/lib/content";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    inquiryType: "",
    region: "",
    budgetRange: "",
    website: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16">
          <div className="container-custom">
            <Breadcrumb items={[{ label: "Contact" }]} />
            <div className="max-w-3xl mt-8">
              <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                Contact
              </span>
              <h1 className="text-h1 text-white mb-6">
                Let's discuss your campaign goals
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                Tell us what you're building, launching, or planning. We'll help explore 
                where football vertical strategy can support your objectives.
              </p>
            </div>
          </div>
        </section>

        <Section>
          <SectionContainer>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                {isSubmitted ? (
                  <Card className="p-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-accent-500/10 flex items-center justify-center text-accent-500 mx-auto mb-6">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white mb-4">
                      Thank you for reaching out!
                    </h2>
                    <p className="text-dark-300 mb-6">
                      We've received your message and will get back to you within 1-2 business days.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          companyName: "",
                          inquiryType: "",
                          region: "",
                          budgetRange: "",
                          website: "",
                          message: "",
                        });
                      }}
                      className="text-accent-400 hover:text-accent-300 font-medium"
                    >
                      Submit another inquiry
                    </button>
                  </Card>
                ) : (
                  <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="fullName" className="block text-white text-sm font-medium mb-2">
                            Full Name <span className="text-accent-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors"
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-white text-sm font-medium mb-2">
                            Work Email <span className="text-accent-500">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="companyName" className="block text-white text-sm font-medium mb-2">
                            Company Name <span className="text-accent-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="companyName"
                            name="companyName"
                            required
                            value={formData.companyName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors"
                            placeholder="Company Inc."
                          />
                        </div>
                        <div>
                          <label htmlFor="inquiryType" className="block text-white text-sm font-medium mb-2">
                            Inquiry Type <span className="text-accent-500">*</span>
                          </label>
                          <select
                            id="inquiryType"
                            name="inquiryType"
                            required
                            value={formData.inquiryType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-accent-500 focus:outline-none transition-colors appearance-none cursor-pointer"
                          >
                            <option value="">Select type...</option>
                            {inquiryTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="region" className="block text-white text-sm font-medium mb-2">
                            Target Market / Region
                          </label>
                          <input
                            type="text"
                            id="region"
                            name="region"
                            value={formData.region}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors"
                            placeholder="e.g., Europe, Global"
                          />
                        </div>
                        <div>
                          <label htmlFor="budgetRange" className="block text-white text-sm font-medium mb-2">
                            Budget Range
                          </label>
                          <select
                            id="budgetRange"
                            name="budgetRange"
                            value={formData.budgetRange}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-accent-500 focus:outline-none transition-colors appearance-none cursor-pointer"
                          >
                            <option value="">Select range...</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range}>
                                {range}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="website" className="block text-white text-sm font-medium mb-2">
                          Website / Product URL
                        </label>
                        <input
                          type="url"
                          id="website"
                          name="website"
                          value={formData.website}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors"
                          placeholder="https://yourcompany.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-white text-sm font-medium mb-2">
                          Message <span className="text-accent-500">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors resize-none"
                          placeholder="Tell us about your project, goals, and timeline..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message
                            <Send className="w-5 h-5 ml-2" />
                          </>
                        )}
                      </button>

                      <p className="text-dark-500 text-sm text-center">
                        We typically respond within 1-2 business days.
                      </p>
                    </form>
                  </Card>
                )}
              </div>

              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-white font-semibold mb-4">Other Ways to Reach Us</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-accent-500 mt-0.5" />
                      <div>
                        <div className="text-dark-400 text-sm">Email</div>
                        <a href={`mailto:${siteConfig.email}`} className="text-white hover:text-accent-400 transition-colors">
                          {siteConfig.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-accent-500 mt-0.5" />
                      <div>
                        <div className="text-dark-400 text-sm">Location</div>
                        <div className="text-white">Global Operations</div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-white font-semibold mb-4">What to Expect</h3>
                  <ul className="space-y-3 text-dark-300 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                      <span>Response within 1-2 business days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                      <span>Initial discovery call to understand your needs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                      <span>Custom proposal based on your objectives</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                      <span>Clear timeline and deliverables outline</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-6 bg-accent-500/10 border-accent-500/20">
                  <h3 className="text-white font-semibold mb-2">World Cup 2026</h3>
                  <p className="text-dark-300 text-sm">
                    Planning for World Cup 2026? Now is the time to start preparing your 
                    football marketing strategy. Let's discuss early.
                  </p>
                </Card>
              </div>
            </div>
          </SectionContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}

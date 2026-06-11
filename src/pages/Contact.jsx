import { useState } from 'react'
import { Helmet } from 'react-helmet-async'

const fundingAmounts = [
  'Under $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000 – $250,000',
  '$250,000 – $500,000',
  '$500,000+',
]

export default function Contact() {
  const [form, setForm] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    fundingAmount: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact Us | Request a Funding Review — Echo North Capital</title>
        <meta name="description" content="Request a business funding review from Echo North Capital. Fill out our contact form and a consultant will reach out to help you explore your capital options." />
      </Helmet>

      {/* Hero */}
      <section className="bg-primary pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Get in Touch</p>
          <h1 className="font-heading text-4xl md:text-5xl text-white font-bold mb-4">
            Request a Funding Review
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Complete the form below and one of our consultants will be in touch to help you explore funding options available for your business.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div>
              <h2 className="font-heading text-2xl text-primary font-semibold mb-6">How We Can Help</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Our business funding consultants work with you to understand your financial situation and help identify capital solutions that may be right for your business.
              </p>
              <div className="space-y-5 mb-8">
                {[
                  { icon: '📋', label: 'Review Your Eligibility', desc: 'We assess your business profile to identify potential funding options.' },
                  { icon: '🔍', label: 'Explore Capital Solutions', desc: 'From working capital to equipment financing, we help match you to the right product.' },
                  { icon: '🤝', label: 'Lender Connections', desc: 'We facilitate introductions to our network of vetted funding partners.' },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <span className="text-xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-primary text-sm">{item.label}</p>
                      <p className="text-gray-500 text-sm mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-primary rounded-xl p-6 text-white">
                <h3 className="font-heading text-lg font-semibold mb-3 text-accent">Important Notice</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Echo North Capital is a consulting firm, not a lender. We do not guarantee funding approval. All options are subject to lender review and eligibility requirements. This is an informational inquiry only.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="bg-white rounded-2xl shadow-md p-10 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl text-primary font-semibold mb-3">Thank You!</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    We've received your funding review request. A consultant will review your information and reach out to you within 1–2 business days.
                  </p>
                  <p className="text-sm text-gray-400">
                    Please note: Submitting this form does not guarantee funding. Our team will contact you to discuss your options.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl shadow-md p-8 md:p-10"
                >
                  <h2 className="font-heading text-2xl text-primary font-semibold mb-7">
                    Funding Inquiry Form
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="fullName">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="businessName">
                        Business Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="businessName"
                        name="businessName"
                        required
                        value={form.businessName}
                        onChange={handleChange}
                        placeholder="Acme LLC"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="email">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="phone">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="(555) 000-0000"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="fundingAmount">
                      Funding Amount Needed <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="fundingAmount"
                      name="fundingAmount"
                      required
                      value={form.fundingAmount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition bg-white"
                    >
                      <option value="">Select a range...</option>
                      {fundingAmounts.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-7">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="message">
                      Tell Us About Your Business &amp; Funding Needs
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your business, how long you've been operating, and how you plan to use the funding..."
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition resize-y"
                    />
                  </div>

                  <p className="text-xs text-gray-400 mb-5 leading-relaxed">
                    By submitting this form, you acknowledge that Echo North Capital will use your information to contact you regarding funding consultation services. Submitting this form does not constitute an application for credit or guarantee of funding.
                  </p>

                  <button type="submit" className="btn-primary w-full sm:w-auto text-center">
                    Submit Funding Review Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

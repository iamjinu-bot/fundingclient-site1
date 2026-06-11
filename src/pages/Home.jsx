import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const stats = [
  { value: '500+', label: 'Businesses Assisted' },
  { value: '$200M+', label: 'Capital Explored' },
  { value: '15+', label: 'Funding Partners' },
  { value: '98%', label: 'Client Satisfaction' },
]

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    title: 'Funding Consultation',
    desc: 'Our team helps you explore funding options that align with your business stage, revenue, and growth goals. We review your eligibility before connecting you with lenders.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
      </svg>
    ),
    title: 'Capital Strategy',
    desc: 'We help you understand your capital needs and identify the right mix of funding solutions — from short-term working capital to long-term growth financing.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
    ),
    title: 'Lender Matching',
    desc: 'We connect you with our network of trusted lending partners and funding sources, helping streamline the application and review process on your behalf.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
      </svg>
    ),
    title: 'Application Support',
    desc: 'Our consultants guide you through the documentation and application process, helping ensure your submission is complete and positions you as a strong candidate.',
  },
]

const fundingSolutions = [
  {
    title: 'Working Capital',
    desc: 'Access short-term capital to cover day-to-day operational expenses, manage cash flow gaps, and keep your business running smoothly.',
    color: 'border-l-accent',
  },
  {
    title: 'Equipment Financing',
    desc: 'Explore funding options to acquire or upgrade equipment and machinery without depleting your working capital reserves.',
    color: 'border-l-blue-500',
  },
  {
    title: 'Business Lines of Credit',
    desc: 'A flexible revolving credit facility that lets you draw funds as needed and repay on your schedule — ideal for managing variable expenses.',
    color: 'border-l-green-500',
  },
  {
    title: 'Revenue-Based Funding',
    desc: 'Explore merchant cash advance-style funding options tied to your business revenue — often with flexible repayment structures.',
    color: 'border-l-purple-500',
  },
  {
    title: 'Term Funding',
    desc: 'Structured business loans with defined repayment periods — suitable for larger capital investments and long-term growth initiatives.',
    color: 'border-l-orange-500',
  },
  {
    title: 'SBA & Alternative Programs',
    desc: 'We help you explore government-backed and alternative lending programs that may offer competitive terms for qualifying businesses.',
    color: 'border-l-teal-500',
  },
]

const steps = [
  { step: '01', title: 'Request a Review', desc: 'Complete our brief intake form to share your business details and funding needs.' },
  { step: '02', title: 'Eligibility Assessment', desc: 'Our consultants review your information and help identify funding options you may qualify for.' },
  { step: '03', title: 'Explore Your Options', desc: 'We present potential capital solutions and walk you through the terms and requirements.' },
  { step: '04', title: 'Application & Submission', desc: 'With your approval, we help prepare and submit your application to matched lenders.' },
]

const testimonials = [
  {
    name: 'Marcus T.',
    role: 'Restaurant Owner',
    quote: 'The team at Echo North walked me through every option and helped me understand what I qualified for. The process was transparent and professional from start to finish.',
  },
  {
    name: 'Sandra L.',
    role: 'Retail Business Owner',
    quote: 'I was overwhelmed by all the funding options out there. Echo North helped me narrow it down and find a solution that actually fit my business needs.',
  },
  {
    name: 'James R.',
    role: 'Construction Company',
    quote: 'Professional, responsive, and knowledgeable. They helped us explore equipment financing options we didn\'t even know existed for our industry.',
  },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Echo North Capital | Business Funding &amp; Capital Consulting</title>
        <meta name="description" content="Echo North Capital helps businesses explore funding options and capital solutions. Request a free funding review today — working capital, equipment financing, lines of credit, and more." />
      </Helmet>

      {/* Hero */}
      <section className="relative bg-primary overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-label text-accent mb-4">Business Capital Consulting</p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight mb-6">
              Helping Businesses <span className="text-accent">Explore</span> the Right Funding Options
            </h1>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
              Echo North Capital connects growing businesses with capital solutions tailored to their needs. We guide you through the process of reviewing your eligibility — no guarantees, just honest consultation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Request a Funding Review
              </Link>
              <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-outline">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-heading text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-primary/80 text-sm font-medium mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="section-label">About Echo North Capital</p>
              <h2 className="section-title mb-6">
                A Trusted Partner in Business Capital Consulting
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Echo North Capital is a business funding consultancy dedicated to helping entrepreneurs and business owners navigate the complex landscape of commercial financing. We work with a wide range of industries to help identify capital solutions that align with your goals.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Our approach is built on transparency, compliance, and education. We help you explore funding options — not make promises. Every business is unique, and our consultants take the time to understand yours before presenting any path forward.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We are not a lender. We are a consulting firm that helps you understand your options, prepare your documentation, and connect with appropriate funding sources in our network. Approval is always subject to lender review.
              </p>
              <Link to="/contact" className="btn-primary">
                Schedule a Consultation
              </Link>
            </div>
            <div className="relative">
              <div className="bg-primary rounded-2xl p-10 text-white">
                <h3 className="font-heading text-2xl font-semibold mb-6 text-accent">Our Core Values</h3>
                {[
                  { title: 'Transparency', desc: 'We explain every option clearly, including costs, terms, and realistic expectations.' },
                  { title: 'Compliance', desc: 'We operate with integrity and adhere to all applicable regulations and best practices.' },
                  { title: 'Client-First', desc: 'Your business success drives our recommendations — not commissions or shortcuts.' },
                  { title: 'Education', desc: 'We believe informed clients make better decisions. We take time to teach, not just transact.' },
                ].map((v) => (
                  <div key={v.title} className="flex gap-4 mb-5 last:mb-0">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white">{v.title}</p>
                      <p className="text-gray-400 text-sm mt-1">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label">What We Do</p>
            <h2 className="section-title mb-4">Business Funding Consultation Services</h2>
            <p className="text-gray-600">
              We offer a comprehensive range of consulting services designed to help business owners explore and access capital solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="card group">
                <div className="text-accent mb-4 group-hover:scale-110 transition-transform duration-200">
                  {s.icon}
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-3">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/contact" className="btn-primary">
              Request a Funding Review
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Our Process</p>
            <h2 className="font-heading text-3xl md:text-4xl text-white font-bold mb-4">How the Funding Review Works</h2>
            <p className="text-gray-400">
              A straightforward, consultative process designed to help you explore your options — with no obligation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                <div className="w-14 h-14 rounded-full bg-accent text-primary font-heading text-xl font-bold flex items-center justify-center mx-auto mb-5">
                  {s.step}
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-[calc(50%+3rem)] right-[calc(-50%+3rem)] h-0.5 bg-accent/30" />
                )}
                <h3 className="font-heading text-white text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding Solutions */}
      <section id="funding-solutions" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label">Capital Solutions</p>
            <h2 className="section-title mb-4">Funding Options We Help You Explore</h2>
            <p className="text-gray-600">
              We work with a range of funding products. Below are some of the capital solutions we help businesses review and explore. Availability and eligibility vary.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fundingSolutions.map((f) => (
              <div key={f.title} className={`card border-l-4 ${f.color}`}>
                <h3 className="font-heading text-xl font-semibold text-primary mb-3">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-8 max-w-xl mx-auto">
            Disclaimer: All funding options are subject to lender underwriting, eligibility requirements, and approval. Echo North Capital does not guarantee funding. Terms vary by lender and program.
          </p>
          <div className="text-center mt-6">
            <Link to="/contact" className="btn-primary">
              Explore Your Options
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="section-label">Client Experiences</p>
            <h2 className="section-title mb-4">What Business Owners Are Saying</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map((t) => (
              <div key={t.name} className="card">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic mb-5">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-primary text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-accent py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-primary font-bold mb-4">
            Ready to Explore Your Funding Options?
          </h2>
          <p className="text-primary/80 text-lg mb-8 max-w-xl mx-auto">
            Request a no-obligation funding review and let our consultants help you understand what capital solutions may be available for your business.
          </p>
          <Link to="/contact" className="btn-primary bg-primary text-white hover:bg-primary-dark">
            Request a Funding Review
          </Link>
        </div>
      </section>
    </>
  )
}

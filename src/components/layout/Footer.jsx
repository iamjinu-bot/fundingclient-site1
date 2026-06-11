import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleHashLink = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault()
      const id = to.replace('/#', '')
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-primary text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-accent rounded flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L3 7v11h5v-6h4v6h5V7L10 2z" fill="#1B2A4A"/>
                </svg>
              </div>
              <span className="font-heading text-white text-lg font-semibold leading-tight">
                Echo North Capital
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-4">
              We help businesses explore funding options and connect with capital solutions tailored to their unique needs. Our consultants guide you through the process of reviewing your eligibility.
            </p>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              Approval is not guaranteed. All funding options are subject to lender review and eligibility requirements. This website is for informational purposes only.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/#about' },
                { label: 'Our Services', to: '/#services' },
                { label: 'Funding Solutions', to: '/#funding-solutions' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={(e) => handleHashLink(e, link.to)}
                    className="hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Legal</h4>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link to="/privacy-policy" className="hover:text-accent transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-use" className="hover:text-accent transition-colors duration-200">
                  Terms of Use
                </Link>
              </li>
            </ul>
            <h4 className="text-white font-semibold mb-3 text-sm tracking-wide uppercase">Contact</h4>
            <p className="text-sm">info@echonorthcapital.com</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Echo North Capital. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-use" className="hover:text-accent transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

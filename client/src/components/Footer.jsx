import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'India.gov.in', href: 'https://www.india.gov.in/' },
  { label: 'MyGov', href: 'https://www.mygov.in/' },
  { label: 'Digital India', href: 'https://www.digitalindia.gov.in/' },
  { label: 'PM India', href: 'https://www.pmindia.gov.in/' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="mb-4 flex items-center gap-2">
              <span className="text-2xl">🇮🇳</span>
              <span className="text-lg font-bold text-white">Bharat Seva</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              A curated directory of official Indian government portals. This is an
              unofficial aggregator — always verify information on official websites.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-saffron transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-saffron transition">
                  All Services
                </Link>
              </li>
              <li>
                <a href="/#categories" className="hover:text-saffron transition">
                  Categories
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="mb-4 font-semibold text-white">National Portals</h4>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-saffron transition"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Bharat Seva Hub. For educational purposes.{' '}
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem('bharat-seva-intro')
                window.location.reload()
              }}
              className="text-saffron hover:underline"
            >
              Replay intro
            </button>
          </p>
          <div className="flex gap-1 text-lg">
            <span className="h-1 w-8 rounded bg-saffron" title="Saffron" />
            <span className="h-1 w-8 rounded bg-white" title="White" />
            <span className="h-1 w-8 rounded bg-india-green" title="Green" />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    discover: [
      { label: 'Technical Workshops', href: '#discover' },
      { label: 'Hackathons', href: '#discover' },
      { label: 'Cultural Activities', href: '#discover' },
      { label: 'Sports & Fitness', href: '#discover' },
      { label: 'Clubs & Communities', href: '#discover' },
      { label: 'Career Events', href: '#discover' },
    ],
    learn: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Features', href: '#features' },
      { label: 'FAQ', href: '#faq' },
    ],
    connect: [
      { label: 'Share Your Interest', href: '#interest' },
      { label: 'Concept Preview', href: '#discover' },
    ],
  };

  return (
    <footer className="bg-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8" role="contentinfo">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="h-8 w-8 text-primary-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm6 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"
                />
              </svg>
              <span className="text-xl font-bold">CampusConnect</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              A proposed campus event-discovery platform concept for Lovely Professional University
              students. Currently in concept validation phase.
            </p>
            <p className="text-slate-500 text-xs">
              <strong className="text-slate-400">Status:</strong> Under development — no mobile app,
              live database, or registration system exists.
            </p>
          </div>

          <nav aria-label="Discover categories">
            <h3 className="font-semibold text-white mb-4">Discover</h3>
            <ul className="space-y-3">
              {footerLinks.discover.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-primary-300 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Learn more">
            <h3 className="font-semibold text-white mb-4">Learn</h3>
            <ul className="space-y-3">
              {footerLinks.learn.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-primary-300 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Connect">
            <h3 className="font-semibold text-white mb-4">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-primary-300 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} CampusConnect — A proposed concept for Lovely Professional University
              students. Not an official university application or service.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                aria-label="Privacy Policy (not available)"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                aria-label="Terms of Service (not available)"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                aria-label="Contact (not available)"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
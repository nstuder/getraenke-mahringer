import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Forlenstraße 4-6, 68305 Mannheim</span>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a className="hover:underline" href="tel:+49621753954">+49 (0)6 21 75 39 54</a>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a className="hover:underline" href="mailto:bernd-mahringer@t-online.de">bernd-mahringer@t-online.de</a>
              </div>
            </div>
          </div>
          <div className="md:text-right">
            <h3 className="text-lg font-semibold mb-4">Rechtliches</h3>
            <div className="space-y-2">
              <Link href="/impressum" className="block hover:underline">Impressum & Kontakt</Link>
              <Link href="/datenschutz" className="block hover:underline">Datenschutz</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} Getränkeervice Mahringer. Alle Rechte vorbehalten.</p>
          <Link href="/login" className="mt-2 md:mt-0 text-xs text-white/40 hover:text-white transition-colors cursor-pointer">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';

export function MainHeaderCompact() {
  return (
    <header className="bg-white border-b border-grey-200">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-6">
        <Link href="/" className="flex-shrink-0">
          <span className="text-primary font-bold text-base tracking-tight">FC</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-main-600">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/special-offers" className="hover:text-primary transition-colors">
            Special offers
          </Link>
        </nav>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            aria-label="Search"
            className="p-2 text-main-600 hover:text-primary transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <Link href="/account" aria-label="Account" className="p-2 text-main-600 hover:text-primary transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative p-2 text-main-600 hover:text-primary transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

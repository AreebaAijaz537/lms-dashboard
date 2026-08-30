'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/', label: 'Overview' },
  { href: '/', label: 'Students' },
  { href: '/courses', label: 'Courses' },
];

export default function Topbar({ crumb }) {
  const pathname = usePathname();

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-panel px-6 py-4 shadow-card">
      <div className="flex items-baseline gap-2 text-lg">
        <span className="font-semibold text-ink">LMS Reports</span>
        {crumb && (
          <>
            <span className="text-muted">/</span>
            <span className="text-muted">{crumb}</span>
          </>
        )}
      </div>
      <nav className="flex items-center gap-6 text-sm">
        {tabs.map((tab) => {
          const active =
            tab.href === '/' ? pathname === '/' || pathname.startsWith('/students') : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={
                active
                  ? 'border-b-2 border-accent pb-1 font-medium text-accent'
                  : 'pb-1 text-muted transition hover:text-ink'
              }
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

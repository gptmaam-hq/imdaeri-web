"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/dashboard", label: "대시보드",    icon: "📊" },
  { href: "/tenants",   label: "세입자 관리",  icon: "🏠" },
  { href: "/payments",  label: "납부 관리",    icon: "💳" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-52 shrink-0 bg-indigo-900 text-white flex flex-col">
      <div className="px-6 py-6 border-b border-indigo-700">
        <span className="text-xl font-bold tracking-tight">임대리</span>
        <p className="text-indigo-300 text-xs mt-0.5">임대관리 서비스</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map(({ href, label, icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-indigo-700 text-white font-medium"
                  : "text-indigo-200 hover:bg-indigo-800"
              }`}
            >
              <span>{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-6 py-4 text-indigo-400 text-xs border-t border-indigo-700">
        v0.1.0
      </div>
    </aside>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata: Metadata = {
  title: { absolute: "Admin | Travis Weerts" },
  robots: { index: false, follow: false },
};

// Always read fresh data and the session cookie
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-tw-black text-tw-white font-object-regular">
      <header className="flex items-center justify-between px-4 md:px-8 py-5 border-b border-tw-grey-dark">
        <Link href="/admin" className="flex items-center gap-3">
          <Logo />
          <span className="text-xs uppercase tracking-[0.2em] text-tw-grey">CMS</span>
        </Link>
        <Link href="/" className="text-xs text-tw-grey hover:text-tw-white">
          View site ↗
        </Link>
      </header>
      <main className="px-4 md:px-8 py-8 max-w-5xl mx-auto">{children}</main>
    </div>
  );
}

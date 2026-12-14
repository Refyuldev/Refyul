import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.webp";
import type { ReactNode } from "react";

/** Shared layout for the privacy, terms and account-deletion pages. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main className="w-full bg-white font-inter">
      <header className="w-full border-b border-[#E5E7EB]">
        <div className="max-w-[860px] mx-auto px-6 py-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src={logo} alt="Refyul" width={24} height={34} className="w-6 h-auto" />
            <span className="text-2xl font-bold font-montserrat text-primary">Refyul</span>
          </Link>
        </div>
      </header>
      <article className="legal max-w-[860px] mx-auto px-6 py-12 text-[#374151] text-base leading-relaxed">
        <h1 className="text-3xl sm:text-4xl font-bold text-black font-montserrat mb-2">{title}</h1>
        <p className="text-sm text-[#6B7280] mb-10">Last updated: {updated}</p>
        {children}
      </article>
    </main>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-xl font-semibold text-black mt-10 mb-3">{children}</h2>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mb-4">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>;
}

export const CONTACT = {
  email: "info@refyul.org",
  whatsapp: "+234 815 844 0088",
  whatsappUrl: "https://wa.me/2348158440088",
  address: "19 Seriki Street, Idi-Araba, Mushin, Lagos, Nigeria",
};

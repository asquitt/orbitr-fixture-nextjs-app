import Link from "next/link";

const LINKS = [
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
  { href: "/blog/insights/", label: "Repair tips" },
];

export default function SiteHeader() {
  return (
    <header>
      <p>Same-day repairs in Dayton</p>
      <nav>
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

import Link from "next/link";

const LINKS = [
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header>
      <p>Same-day repairs across Dayton</p>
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

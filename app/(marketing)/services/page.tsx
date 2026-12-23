import Link from "next/link";
import { ServiceArea } from "@/components/ServiceArea";
import SiteHeader from "../../../components/SiteHeader";

const button = { background: "#0b3d2e", color: "#fff", padding: "8px 14px", borderRadius: 6 };

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <h1>Services</h1>
        <p>
          <Link href="/contact/" className="cta" style={button}>
            Book a visit
          </Link>{" "}
          <Link href="https://example.com/map" className="cta" style={button}>
            Get directions
          </Link>
        </p>
        <ServiceArea />
        <footer>
          <Link href="/contact/" className="cta" style={button}>
            Book a visit
          </Link>{" "}
          <Link href="https://example.com/map" className="cta" style={button}>
            Get directions
          </Link>
        </footer>
      </main>
    </>
  );
}

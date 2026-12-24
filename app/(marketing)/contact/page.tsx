import { Card } from "@/components/Card";
import SiteHeader from "@/components/SiteHeader";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <h1>Contact</h1>
        <Card title="Home repairs" text="We fix leaks, drains and heaters." />
        <Card title="Yearly check" text="One visit before each winter." />
      </main>
    </>
  );
}

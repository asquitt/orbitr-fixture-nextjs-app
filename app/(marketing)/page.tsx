export const metadata = {
  title: "Northline Home Services | Home",
  description: "Northline Home Services fixes heating, cooling and plumbing for homes.",
};

export default function MarketingHomePage() {
  return (
    <main>
      <h1>Northline Home Services</h1>
      <p>Heating, cooling and plumbing repairs for homes.</p>
      <p><a href="/contact/">Get a quote</a></p>
      <ul>
        <li>Furnace and boiler repair</li>
        <li>Air conditioning service</li>
        <li>Leak and drain repair</li>
      </ul>
      <p id="fixture-marker">fixture marker: nextjs-app-r1</p>
    </main>
  );
}

export function Card({ title, text }: { title: string; text: string }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

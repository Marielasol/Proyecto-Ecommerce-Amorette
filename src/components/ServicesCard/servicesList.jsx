import Services from "./services";



export default function ServicesList({ items }) {
  return (
    <section className="grid">
      {items.map(p => <Services key={p.id} item={p} />)}
    </section>
  );
}
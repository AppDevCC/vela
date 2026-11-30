import { Link, useParams } from "react-router-dom";
import { notes } from "../data";

export function Notes() {
  const { slug } = useParams();
  const page = notes.find((item) => item.slug === (slug ?? "start")) ?? notes[0];

  return (
    <div className="detail">
      <article className="note">
        <p className="kicker">Notes</p>
        <h1>{page.title}</h1>
        <p className="lede">{page.lede}</p>
        {page.sections.map((section) => (
          <section key={section.h}>
            <h2>{section.h}</h2>
            <p>{section.p}</p>
          </section>
        ))}
      </article>
      <aside className="stack">
        {notes.map((item) => (
          <Link key={item.slug} to={`/notes/${item.slug}`} className="tile">
            <h3>{item.title}</h3>
            <p>{item.lede}</p>
          </Link>
        ))}
      </aside>
    </div>
  );
}

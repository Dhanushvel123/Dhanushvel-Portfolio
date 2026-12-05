import { useSite } from "../context/SiteContext.jsx";

export default function Education() {
    const profile = useSite();
  return (
    <section className="section section-alt" id="education">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Education and certification</h2>
        </div>
        <div className="edu-list">
          {profile.education.map((item) => (
            <article className="edu-item" key={item.title}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </div>
              <span className="edu-period">{item.period}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
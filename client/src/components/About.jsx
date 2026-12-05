import { useSite } from "../context/SiteContext.jsx";

export default function About() {
      const profile = useSite();
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">About me</h2>
        </div>
        <div className="about-grid">
          <div className="about-text">
            {profile.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <dl className="facts">
            {profile.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
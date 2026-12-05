import { useSite } from "../context/SiteContext.jsx";

export default function Skills() {
      const profile = useSite();
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Skills</h2>
          <p className="section-lead">The tools I use to build and ship full-stack products.</p>
        </div>
        <div className="skills-grid">
          {profile.skills.map((group) => (
            <div className="skill-group" key={group.group}>
              <h3>{group.group}</h3>
              <ul className="skill-chips">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
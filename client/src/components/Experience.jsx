import { useSite } from "../context/SiteContext.jsx";

export default function Experience() {
      const profile = useSite();
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Experience</h2>
        </div>
        <div className="timeline">
          {profile.experience.map((job) => (
            <article className="timeline-item" key={job.company}>
              <h3>{job.role}</h3>
              <p className="timeline-meta">
                {job.company} · {job.period}
              </p>
              <ul className="timeline-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
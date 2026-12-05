import { useCallback, useEffect, useMemo, useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { fetchProjects, assetUrl } from "../api/api.js";

const CATEGORIES = ["All", "Full-Stack", "Frontend"];

function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="project-card">
      <div className="project-media">
        {project.imageUrl && !imageFailed ? (
          <img
            src={assetUrl(project.imageUrl)}
            alt={`${project.title} screenshot`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="project-initial" aria-hidden="true">
            {project.title.charAt(0)}
          </span>
        )}
        {project.featured && <span className="project-badge">Featured</span>}
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        {project.highlights?.length > 0 && (
          <ul className="project-points">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <ul className="project-stack">
          {project.techStack?.map((tech) => (
            <li key={tech} className="chip chip-plain">
              {tech}
            </li>
          ))}
        </ul>
        {(project.liveUrl || project.githubUrl) && (
          <div className="project-links">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <FiExternalLink aria-hidden="true" /> Live site
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <FiGithub aria-hidden="true" /> Source code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");
  const [filter, setFilter] = useState("All");

  const load = useCallback(() => {
    setStatus("loading");
    fetchProjects()
      .then((data) => {
        setProjects(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter]
  );

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Projects</h2>
          <p className="section-lead">
            Production websites and business applications I have built or contributed to.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={filter === category}
              className={`filter-tab ${filter === category ? "active" : ""}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {status === "loading" && (
          <div className="project-grid" aria-busy="true">
            <div className="skeleton" />
            <div className="skeleton" />
          </div>
        )}

        {status === "error" && (
          <div className="state-box">
            <p>Projects could not be loaded. Check your connection and try again.</p>
            <button className="btn btn-primary btn-sm" onClick={load}>
              Retry
            </button>
          </div>
        )}

        {status === "ready" && visible.length === 0 && (
          <div className="state-box">
            <p>No projects in this category yet.</p>
          </div>
        )}

        {status === "ready" && visible.length > 0 && (
          <div className="project-grid">
            {visible.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
import { useState } from "react";
import { FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { assetUrl } from "../api/api.js";
import { useSite } from "../context/SiteContext.jsx";

export default function Hero() {
      const profile = useSite();
  const [photoFailed, setPhotoFailed] = useState(false);
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <h1>{profile.headline}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View projects
            </a>
            <a href={profile.resume} className="btn btn-ghost" download>
              <FiDownload aria-hidden="true" /> Download resume
            </a>
          </div>
          <div className="hero-links">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FiMail />
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-frame">
            {photoFailed ? (
              <div className="photo-fallback" aria-label={profile.name}>
                {initials}
              </div>
            ) : (
              <img
               src={assetUrl(profile.photo)}
                alt={`Portrait of ${profile.name}`}
                onError={() => setPhotoFailed(true)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
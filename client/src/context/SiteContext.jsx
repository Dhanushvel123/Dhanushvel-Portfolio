import { createContext, useContext, useEffect, useState } from "react";
import { profile as fallback } from "../data/profile.js";
import { fetchProfile, fetchSkills, fetchExperience, fetchEducation } from "../api/api.js";

const SiteContext = createContext(fallback);

// Components call useSite() and get the same shape as data/profile.js.
export const useSite = () => useContext(SiteContext);

export const groupSkills = (skills) => {
  const groups = new Map();
  skills.forEach((skill) => {
    if (!groups.has(skill.group)) groups.set(skill.group, []);
    groups.get(skill.group).push(skill.name);
  });
  return [...groups].map(([group, items]) => ({ group, items }));
};

const pick = (value, alt) => (Array.isArray(value) ? (value.length ? value : alt) : value || alt);

// Database values win; anything missing falls back to data/profile.js.
export const mergeSite = ({ profile, skills, experience, education }) => ({
  ...fallback,
  name: pick(profile.name, fallback.name),
  role: pick(profile.role, fallback.role),
  headline: pick(profile.headline, fallback.headline),
  intro: pick(profile.intro, fallback.intro),
  about: pick(profile.about, fallback.about),
  facts: pick(profile.facts, fallback.facts),
  email: pick(profile.email, fallback.email),
  phone: pick(profile.phone, fallback.phone),
  location: pick(profile.location, fallback.location),
  linkedin: pick(profile.linkedin, fallback.linkedin),
  github: pick(profile.github, fallback.github),
  resume: pick(profile.resumeUrl, fallback.resume),
  photo: pick(profile.photoUrl, fallback.photo),
  skills: skills.length ? groupSkills(skills) : fallback.skills,
  experience: experience.length ? experience : fallback.experience,
  education: education.length ? education : fallback.education,
});

const settled = (result, empty) => (result.status === "fulfilled" ? result.value : empty);

export function SiteProvider({ children }) {
  const [site, setSite] = useState(null);

  useEffect(() => {
    // A sleeping free server can take a minute to wake up. After 2.5 s show the
    // static content, then swap in the database content when it arrives.
    const timer = setTimeout(() => setSite((current) => current ?? fallback), 2500);

    Promise.allSettled([
      fetchProfile(),
      fetchSkills(),
      fetchExperience(),
      fetchEducation(),
    ]).then(([profile, skills, experience, education]) =>
      setSite(
        mergeSite({
          profile: settled(profile, {}),
          skills: settled(skills, []),
          experience: settled(experience, []),
          education: settled(education, []),
        })
      )
    );

    return () => clearTimeout(timer);
  }, []);

  // Wait for the first response so edited text never flashes the old version.
  // If the API is down, the static content from data/profile.js is used.
  if (!site) {
    return (
      <div className="site-loading" aria-busy="true" aria-label="Loading">
        <span />
      </div>
    );
  }

  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}
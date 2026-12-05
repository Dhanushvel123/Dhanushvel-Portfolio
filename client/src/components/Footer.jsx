import { useSite } from "../context/SiteContext.jsx";

export default function Footer() {
    const profile = useSite();
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Node.js, Express and MongoDB</span>
      </div>
    </footer>
  );
}
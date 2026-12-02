import { site } from "@/lib/content";
import Hours from "@/components/Hours";

export default function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <div className="footer__brand" role="img" aria-label="Teeloffel Galley">
              <span className="lm" />
              <span className="lw" />
              <small>{site.tagline}</small>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`tel:+91${site.phone}`}>+91 {site.phone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li style={{ color: "var(--grey)" }}><Hours /></li>
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul>
              {site.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Teeloffel Galley. All rights reserved.</span>
          <span>{site.chef}</span>
          <span className="footer__credit">
            Built and maintained by{" "}
            <a href="https://akwebdevelopers.com" target="_blank" rel="noopener">akwebdevelopers.com</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

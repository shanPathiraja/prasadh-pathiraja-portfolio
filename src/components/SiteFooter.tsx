import { Download, Github, Linkedin, Mail } from './Icons';
import { PROJECTS } from '@/data/portfolio';
import { SOCIALS } from '@/lib/socials';

const CV_HREF = '/buddhika-prasadh-pathiraja-cv.pdf';

export default function SiteFooter() {
  return (
    <footer className="foot-v2">
      <div className="shell">
        <div className="foot-grid">
          <div className="foot-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#process">How I Work</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Capabilities</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="foot-col">
            <h4>Featured Work</h4>
            <ul>
              {PROJECTS.map((p) => (
                <li key={p.name}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col foot-connect">
            <h4>Direct Contact</h4>
            <a className="foot-email" href={`mailto:${SOCIALS.email}`}>
              {SOCIALS.email}
            </a>
            <p className="foot-loc">Colombo, Sri Lanka · GMT+5:30</p>
            <div className="foot-socials">
              <a href={SOCIALS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github />
              </a>
              <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin />
              </a>
              <a href={`mailto:${SOCIALS.email}`} aria-label="Email">
                <Mail />
              </a>
            </div>
            <a className="btn btn-ghost btn-sm" href={CV_HREF} download>
              <Download /> Download CV
            </a>
          </div>
        </div>

        <div className="foot-bottom">
          <a className="brand" href="#home">
            <span className="brand-mark">BP</span>
            <span className="brand-text">
              <strong>Buddhika Prasadh Pathiraja</strong>
              <span>Full-Stack Software Engineer</span>
            </span>
          </a>
          <p>{`© ${new Date().getFullYear()} Buddhika Prasadh Pathiraja. All rights reserved.`}</p>
        </div>
      </div>
    </footer>
  );
}

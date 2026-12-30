import { ArrowRight, Download, Github, Linkedin, Mail } from './Icons';
import { IridescentDiscsCanvas } from './VideoAnimations';
import { SOCIALS } from '@/lib/socials';

const CV_HREF = '/buddhika-prasadh-pathiraja-cv.pdf';

export default function Contact() {
  return (
    <section className="section contact-v2" id="contact" data-prog>
      {/* Glowing planet horizon + shooting stars + radar-pulse CTA (video 00:44-00:48 & 01:28-01:30) */}
      <div className="horizon-stage">
        <div className="shooting-stars" aria-hidden="true">
          <span className="shooting-star s1" />
          <span className="shooting-star s2" />
          <span className="shooting-star s3" />
        </div>
        <div className="horizon-arc" aria-hidden="true" />

        <div className="shell radar-wrap">
          <div className="radar-rings" aria-hidden="true">
            <span className="radar-ring r1" />
            <span className="radar-ring r2" />
            <span className="radar-ring r3" />
          </div>

          <div className="radar-core stagger">
            <span className="radar-emblem">BP</span>
            <h2 className="h2">
              Have a <em>project</em> in mind?
            </h2>
            <p className="lead">
              I&apos;m open to discussing full-time engineering roles, select
              freelance builds, and technical collaborations.
            </p>
            <div className="radar-actions">
              <a className="btn btn-primary" href={`mailto:${SOCIALS.email}`}>
                Get In Touch
                <span className="btn-orb" aria-hidden="true">
                  <ArrowRight />
                </span>
              </a>
              <a className="btn btn-ghost" href={CV_HREF} download>
                <Download /> Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Live 3D Rotating Iridescent Glass Discs + "Let's Talk" scroll marquee (video 01:33-01:37) */}
      <div className="glass-banner" data-prog aria-label="Let's Talk">
        <IridescentDiscsCanvas className="glass-discs-canvas" />

        <div className="marquee-wrap glass-marquee" data-prog aria-hidden="true">
          <div className="marquee-scroll-shift">
            <div className="marquee-track">
              <span className="glass-marquee-text">
                Let&apos;s Talk &nbsp;·&nbsp; Let&apos;s Build &nbsp;·&nbsp; Let&apos;s Talk &nbsp;·&nbsp;
              </span>
              <span className="glass-marquee-text">
                Let&apos;s Talk &nbsp;·&nbsp; Let&apos;s Build &nbsp;·&nbsp; Let&apos;s Talk &nbsp;·&nbsp;
              </span>
            </div>
          </div>
        </div>

        <div className="shell glass-banner-cta">
          <div className="socials">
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
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { SiteHeader, SiteFooter } from './SiteChrome';

const portrait = `${import.meta.env.BASE_URL}assets/nicholas-full-body.png`;
const arrow = `${import.meta.env.BASE_URL}assets/home-lucide-arrow-down-right4.svg`;

const caseStudies = [
  {
    title: 'KwikKart Design System',
    type: 'Design systems',
    description: 'The KwikKart SaaS Design System establishes a scalable, three-tier framework for consistent data visualization, intuitive interactions, and reusable components. Its documented architecture supports efficient development, AI-assisted iteration, and future product growth.',
    image: `${import.meta.env.BASE_URL}assets/home-image361.png`,
    alt: 'KwikKart design system and component library displayed on a monitor',
    href: 'design-system.html',
    featured: true,
  },
  {
    title: 'KwikKart Employee Tablet',
    type: 'Employee experience',
    description: 'The KwikKart Employee Tablet transforms real-time retail intelligence into actionable tasks. The project focuses on streamlining operational workflows, reducing cognitive load, and improving employee efficiency through intuitive interactions.',
    image: `${import.meta.env.BASE_URL}assets/home-f129672-bda6-e402590223064-a850764-d4.png`,
    alt: 'KwikKart task and alert interface on a tablet',
    href: 'employee-tablet.html',
  },
  {
    title: 'KwikKart Retailer SaaS',
    type: 'Retail analytics',
    description: 'The retailer dashboard organizes data visualization and day-to-day workflows around a consistent set of reusable interface components.',
    image: `${import.meta.env.BASE_URL}assets/home-image386.png`,
    alt: 'KwikKart retailer analytics dashboard displayed on a monitor',
    href: 'retailer-saas.html',
  },
];

const upcomingWork = [
  {
    title: 'KwikKart Website',
    image: `${import.meta.env.BASE_URL}assets/home-image362.png`,
    alt: 'KwikKart marketing website mockup',
  },
  {
    title: 'KwikKart Brand Bible',
    image: `${import.meta.env.BASE_URL}assets/home-image364.png`,
    alt: 'KwikKart brand artwork and logo',
  },
];

const skills = [
  'User-Centered Design', 'Interaction Design', 'Design Thinking',
  'AI-Assisted Design', 'Developer Handoff', 'Brand Strategy', 'Growth Mindset',
];

const tools = ['Figma', 'FigJam', 'Spline', 'Storybook', 'Claude', 'ChatGPT', 'Miro', 'Figma Weave'];

function Arrow() {
  return <img className="link-arrow" src={arrow} alt="" />;
}

function CaseStudyCard({ project }) {
  return (
    <article className={project.featured ? 'work-card work-card-featured' : 'work-card'} data-reveal>
      <div className="work-card-art">
        <img src={project.image} alt={project.alt} loading="lazy" />
      </div>
      <div className="work-card-copy">
        <p className="work-card-type">{project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a className="work-card-link" href={project.href} aria-label={`Read case study: ${project.title}`}>
          Read case study <Arrow />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="portfolio-page portfolio-home">
      <SiteHeader home />
      <main>
        <section className="intro" aria-labelledby="intro-title">
          <div className="site-shell intro-layout">
            <div className="intro-showcase">
              <div className="intro-copy">
                <p className="intro-summary">
                  I enjoy bridging the gap between human needs and business objectives through purposeful design.
                </p>
              </div>
              <div className="intro-art">
                <h1 id="intro-title" className="intro-masthead">
                  <span>Nicholas</span>{' '}<span>Vittitow</span>
                </h1>
                <div className="intro-portrait-frame">
                  <img className="intro-portrait" src={portrait} alt="Nicholas Vittitow" width="1024" height="1536" fetchPriority="high" />
                </div>
                <p className="intro-role">UI / UX Designer &amp; Marketing Designer</p>
              </div>
              <div className="intro-actions">
                <a className="portfolio-button primary-button" href="#projects">View projects <Arrow /></a>
                <a className="portfolio-button secondary-button" href="#about">About me</a>
              </div>
              <p className="intro-experience"><strong>2+</strong><span>Years of design experience</span></p>
            </div>
          </div>
        </section>

        <section id="projects" className="work-section" aria-labelledby="work-title">
          <div className="site-shell">
            <h2 id="work-title" className="section-title">Selected work</h2>
            <div className="work-grid">
              {caseStudies.map(project => <CaseStudyCard key={project.href} project={project} />)}
            </div>
            <div className="upcoming-grid">
              {upcomingWork.map(project => (
                <article className="upcoming-card" key={project.title} data-reveal>
                  <div>
                    <p>Coming soon</p>
                    <h3>{project.title}</h3>
                  </div>
                  <img src={project.image} alt={project.alt} loading="lazy" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="site-shell about-columns">
            <div className="about-copy" data-reveal>
              <h2 id="about-title" className="section-title">About me</h2>
              <p>I'm a UX/UI designer passionate about creating intuitive, user-centered digital experiences that solve real problems. I want to not only design things I find unique and interesting, but create designs that everyone can use.</p>
              <p>My background includes UX/UI design, marketing, branding, product strategy, and 3D modeling for game development. Through game design, I've gained experience optimizing workflows, improving production pipelines, and collaborating to build efficient, high-quality digital experiences.</p>
              <p>I'm always looking to learn new technologies, refine my design process, and create products that are both functional and enjoyable to use.</p>
            </div>
            <div className="about-toolkit" data-reveal>
              <div>
                <h3>Skills</h3>
                <ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
              </div>
              <div>
                <h3>Tools</h3>
                <ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter home />
    </div>
  );
}

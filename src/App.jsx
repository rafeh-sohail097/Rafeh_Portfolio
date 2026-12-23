import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Menu, X, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { projects, skills } from './data/content.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);
const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="wordmark" href="#home" aria-label="Rafeh Sohail, home">RS<span>.</span></a>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">{nav.map(([name, href], i) => <a key={href} href={href} onClick={() => setOpen(false)}><span>0{i + 1}</span>{name}</a>)}<a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></a></nav>
  </header>;
}

function Hero() {
  return <section className="hero" id="home" aria-labelledby="hero-title"><div className="hero-photo" role="img" aria-label="Rafeh standing outdoors at night"/><div className="hero-shade"/>
    <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="status-dot"/> AI STUDENT · SOFTWARE DEVELOPER</p><h1 id="hero-title">Building things<br/>that <em>think</em> and<br/>work in the real world<span className="purple">.</span></h1><p className="hero-intro">I’m Rafeh Sohail — an Artificial Intelligence student exploring the space between intelligent systems and useful software.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17}/></a><a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16}/></a></div>
    </div><div className="hero-meta"><span>ISLAMABAD, PAKISTAN</span><span>SCROLL TO EXPLORE <ArrowDown size={14}/></span></div>
  </section>;
}

function SectionIntro({ kicker, title, children, light = false }) { return <div className={`section-intro${light ? ' on-light' : ''}`}><p className="eyebrow">{kicker}</p><h2>{title}</h2>{children && <p className="section-lede">{children}</p>}</div>; }
function About() { return <section className="section about-section" id="about"><div className="section-wrap"><SectionIntro kicker="A LITTLE CONTEXT · 01" title={<>Curiosity, made<br/><em>practical.</em></>}><>I’m an Artificial Intelligence student at CUST, interested in building AI and software that solve clear, real-world problems.</></SectionIntro><div className="about-body"><div className="about-marker"><Sparkles size={19}/><span>HOW I WORK</span></div><div><p>My work spans machine learning and computer vision, AI-powered applications, backend development, and desktop software. I enjoy taking an idea from a technical challenge to an application people can use.</p><p>That includes an offline inventory and billing system developed for a real business — a chance to connect software decisions with everyday workflows.</p><a className="inline-link" href="#experience">More about my path <ArrowUpRight size={16}/></a></div></div></div></section>; }
function Skills() { return <section className="section skills-section" id="skills"><div className="section-wrap"><SectionIntro kicker="TOOLS & FOUNDATIONS · 02" title={<>A growing<br/><em>toolkit.</em></>}>Technologies and areas I’ve worked with across coursework and practical projects.</SectionIntro><div className="skill-list">{skills.map((group, i) => <div className="skill-row" key={group.title}><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></div></section>; }
function Projects() { return <section className="section projects-section" id="projects"><div className="section-wrap"><div className="projects-heading"><SectionIntro kicker="SELECTED WORK · 03" title={<>Built to be<br/><em>useful.</em></>}>A selection of software and AI projects, from computer vision experiments to tools built for real workflows.</SectionIntro><span className="project-count">04 <i>PROJECTS</i></span></div><div className="project-grid">{projects.map(p => <article className={`project-card${p.featured ? ' project-featured' : ''}`} key={p.number}><div className="project-top"><span>{p.number} / 04</span><span>{p.type}</span></div><div className="project-art" aria-hidden="true"><div className={`art-orbit art-${p.number}`}><span>{p.number}</span><i/><b/></div><span className="art-caption">{p.name.toUpperCase()}</span></div><div className="project-copy"><h3>{p.name}</h3><p>{p.description}</p><ul>{p.details.map(detail => <li key={detail}>{detail}</li>)}</ul><div className="project-stack">{p.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div><p className="project-note">Project visuals are typographic illustrations; screenshots can be added when available.</p></div></section>; }
function Experience() { const entries = [{ kind: 'INDEPENDENT DEVELOPMENT', title: 'Software for a working business', meta: 'INDEPENDENT PROJECT', body: 'Developed and delivered an offline inventory management and billing application for a hardware and electrical store.' }, { kind: 'INTERNSHIP', title: 'Software Development Intern', meta: 'ARKIT SERVICES · APPROX. 1.5 MONTHS', body: 'Software development internship. Specific responsibilities and technologies are not listed here because they have not been confirmed.' }, { kind: 'CUSTOMER EXPERIENCE', title: 'Customer Sales Representative', meta: 'APPROX. 3 MONTHS', body: 'Professional experience in a customer-facing sales role.' }]; return <section className="section experience-section" id="experience"><div className="section-wrap split-section"><SectionIntro kicker="EXPERIENCE · 04" title={<>Learning by<br/><em>doing.</em></>}>A mix of independent software development, internship experience, and customer-facing work.</SectionIntro><div className="timeline">{entries.map((item, i) => <article className="timeline-item" key={item.title}><span className="timeline-index">0{i + 1}</span><div><p className="eyebrow">{item.kind}</p><h3>{item.title}</h3><p className="timeline-meta">{item.meta}</p><p className="timeline-body">{item.body}</p></div></article>)}</div></div></section>; }
function Education() { return <section className="education-section" id="education"><div className="section-wrap education-inner"><p className="eyebrow">EDUCATION · 05</p><div><h2>Studying intelligence.<br/><em>Building understanding.</em></h2><div className="education-details"><strong>Bachelor of Science in Artificial Intelligence</strong><span>Capital University of Science & Technology (CUST)</span><span>September 2023 — July 2027 <i>·</i> CGPA 3.32</span></div></div><span className="education-mark">CUST<br/><small>ISLAMABAD</small></span></div></section>; }
function Contact() { return <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">CONTACT · 06</p><h2>Have something<br/>in <em>mind?</em></h2><p className="contact-copy">For opportunities, collaborations, or a conversation about practical AI and software development.</p><div className="contact-links"><a href="mailto:rafeh9993@gmail.com">rafeh9993@gmail.com <ArrowUpRight size={15}/></a><a href="mailto:rsrararafeh09@gmail.com">rsrararafeh09@gmail.com <ArrowUpRight size={15}/></a><a href="tel:0335-0561674">0335-0561674 <ArrowUpRight size={15}/></a></div><a className="button button-light" href="https://www.linkedin.com/in/rafeh-sohail-aa225830b/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17}/></a><span className="contact-orbit" aria-hidden="true">RS</span></div></section>; }
function Footer() { return <footer className="footer"><a className="wordmark" href="#home">RS<span>.</span></a><span>© {new Date().getFullYear()} Rafeh Sohail</span><a href="#home">BACK TO TOP ↑</a></footer>; }

export default function App() {
  const root = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false });
    let frame;
    const tick = time => { lenis.raf(time); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    lenis.on('scroll', ScrollTrigger.update);
    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener('refresh', onRefresh);
    return () => { cancelAnimationFrame(frame); ScrollTrigger.removeEventListener('refresh', onRefresh); lenis.destroy(); };
  }, []);
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from('.hero-eyebrow, .hero-copy h1, .hero-intro, .hero-actions', { y: 22, opacity: 0, duration: .8, stagger: .13, ease: 'power3.out', delay: .15 });
    gsap.utils.toArray('.section-intro, .skill-row, .timeline-item, .education-inner').forEach(el => gsap.from(el, { y: 28, opacity: 0, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    gsap.utils.toArray('.project-card').forEach((el, i) => gsap.from(el, { y: 34, opacity: 0, duration: .7, delay: i % 2 * .1, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  }, { scope: root });
  return <div ref={root}><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><About/><Skills/><Projects/><Experience/><Education/><Contact/></main><Footer/></div>;
}

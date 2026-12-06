import { Atlas, ProductExplorer, Journey } from './engineering-atlas';
import Link from 'next/link';
import Image from 'next/image';
import { ProjectCard } from '@/components/project-card';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects, achievements, services } from '@/content/data';
export function Intro({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){return <div className="page-intro"><div className="eyebrow"><span className="dot"/> {eyebrow}</div><h1>{title}</h1>{description&&<p>{description}</p>}</div>}
export function ContactCTA(){return <section className="contact-band"><div className="wrap contact-band-inner"><div><span className="eyebrow">Have something in mind?</span><h2>Have something worth building?</h2><p>Whether you need a business website, an AI-powered application or a complete software product, let’s discuss your idea.</p></div><div className="cta-stack"><Link prefetch={false} className="button light-button" href="/contact">Start a project <ArrowUpRight size={17}/></Link><a href="mailto:adnanzeya5@gmail.com">Email me <ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/in/adnan-zeya/">Connect on LinkedIn <ArrowUpRight size={15}/></a></div></div></section>}
export function HomeContent() {
 return <>
 <section className="signature wrap"><div className="signature-copy"><span className="eyebrow">Software engineer / AI product developer</span>
 <h1>Adnan Zeya<span>.</span></h1><h2>Building intelligent, secure and scalable digital products.</h2>
 <p>I develop intelligent, secure and scalable digital products across healthcare, FinTech, artificial intelligence and cloud infrastructure.</p>
 <div className="hero-actions"><Link prefetch={false} className="button" href="/work">Explore my work <ArrowRight size={18}/></Link><Link prefetch={false} className="button secondary" href="/contact">Let’s build something</Link></div>
 <div className="hero-social"><a href="https://www.linkedin.com/in/adnan-zeya/">LinkedIn ↗</a><a href="https://github.com/ADNAN-ZEYA">GitHub ↗</a><a href="mailto:adnanzeya5@gmail.com">Email ↗</a></div></div>
 <figure className="signature-photo"><Image src="/images/profile/portrait.webp" width={1254} height={1254} preload sizes="(max-width:700px) 90vw, 40vw" alt="Adnan Zeya"/><figcaption>Build / Deploy / Secure</figcaption></figure></section>
 <div className="proof-grid wrap proof">{[['381','TCS CodeVita global rank'],['12','Portfolio projects'],['3','Live commercial applications'],['AWS','Certified Cloud Practitioner']].map(([value,label])=><div key={value}><strong>{value}</strong><span>{label}</span></div>)}</div>
 <section className="section wrap"><span className="eyebrow">Commercial applications</span><h2>Real products. Real engineering.</h2><p className="deck">A selection of applications I have built or contributed to across healthcare, finance and intelligent software systems.</p><ProductExplorer/></section>
 <section className="section wrap"><h2>Engineering capabilities</h2><Atlas/></section>
 <section className="section wrap"><h2>Professional experience</h2><Journey/><Link prefetch={false} className="text-link" href="/experience">View full experience →</Link></section>
 <section className="section wrap"><h2>Research &amp; independent work</h2><div className="indie">{projects.slice(3,7).map((p,i)=><ProjectCard key={p.slug} index={i+3} project={p}/>)}</div><Link prefetch={false} className="text-link" href="/work">View all 12 projects →</Link></section>
 <section className="section wrap split"><div><span className="eyebrow">Recognition</span><h2>Competition, research and practice.</h2></div><div className="honors">{[...achievements,'AWS Certified Cloud Practitioner'].map(a=><p key={a}>{a}</p>)}</div></section>
 <section className="section wrap"><h2>From your idea to a working product.</h2><div className="offers">{services.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.deliverables}</p><Link prefetch={false} href={'/work/'+item.project}>See project ↗</Link> <Link prefetch={false} href={'/contact?service='+encodeURIComponent(item.title)}>Discuss a project →</Link></article>)}</div></section><ContactCTA/></>
}
import { Process } from '@/components/engineering-atlas';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Intro, ContactCTA } from '@/components/site';
import { services } from '@/content/data';
export const metadata={alternates:process.env.NEXT_PUBLIC_SITE_URL?{canonical:new URL('/services',process.env.NEXT_PUBLIC_SITE_URL).toString()}:undefined,title:'Services',description:'Website, full-stack, AI, cloud and application security services.'};
export default function Services(){return <><div className="wrap"><Intro eyebrow="SERVICES" title="A practical partner for your next build." description="Project-based software services for founders, businesses and teams. Scope and pricing are tailored to the work."/><div className="services-list">{services.map((s,i)=><article key={s.title}><span className="number">0{i+1}</span><div><h2>{s.title}</h2><p className="lead">{s.description}</p><p><strong>{s.audience}</strong><br/>{s.deliverables}</p><div className="service-links"><Link href={`/work/${s.project}`}>Related work <ArrowUpRight size={15}/></Link><Link href={`/contact?service=${encodeURIComponent(s.title)}`}>Request a quote <ArrowUpRight size={15}/></Link></div></div></article>)}</div><Process/></div><ContactCTA/></>}

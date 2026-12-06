'use client';

import Link from 'next/link';
import { useState } from 'react';
import { projects, experience } from '@/content/data';

const domains = [
  { name:'Full stack', title:'Full-stack engineering', project:'heartpath', tech:'React / Express / TypeScript', text:'Evidence Search connects a clinical interface to an API and its underlying records.', links:[1,5] },
  { name:'Intelligence', title:'Artificial intelligence', project:'iit-ropar-faq', tech:'Gemini embeddings / RAG', text:'Semantic retrieval makes FAQ entries discoverable even when a question uses different wording.', links:[0,5] },
  { name:'Infrastructure', title:'Cloud infrastructure', project:'fintrack', tech:'AWS EC2 / Docker', text:'The finance application runs as a container on EC2. Monitoring follows the release into production.', links:[3,4] },
  { name:'Automation', title:'DevOps and automation', project:'safechat', tech:'GitHub Actions / Trivy / Kubernetes', text:'The delivery pipeline scans container images as part of shipping the moderation service.', links:[2,4] },
  { name:'Security', title:'Application security', project:'aegiscode', tech:'Session cookies / Firestore rules', text:'Session checks protect the tutor workflow. Role-based rules control access to learning content.', links:[0,5] },
  { name:'Data', title:'Database engineering', project:'fintrack', tech:'Supabase / Row-Level Security', text:'Authenticated dashboards rely on row-level policies to scope access to financial records.', links:[0,4] },
];
const positions = [[23,19],[75,17],[79,50],[72,82],[23,81],[17,51]];
export function Atlas(){
  const [selected,setSelected]=useState(0);
  const domain=domains[selected];
  const project=projects.find(p=>p.slug===domain.project)!;
  return <div className="atlas"><div className="node-map" role="group" aria-label="Engineering domains">
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">{positions.map(([x,y],i)=><path key={i} className={i===selected||domain.links.includes(i)?'hot':''} d={`M50 50 L${x} ${y}`}/>)}</svg>
    <div className="map-core">AZ</div>
    {domains.map((item,i)=><button key={item.name} style={{left:positions[i][0]+'%',top:positions[i][1]+'%'}} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{item.name}</button>)}
    </div><div className="atlas-note" aria-live="polite" key={domain.name}><span className="eyebrow">Engineering field notes</span><h3>{domain.title}</h3><p>{domain.text}</p><code>{domain.tech}</code><Link href={'/work/'+project.slug}>Explore {project.name} ↗</Link></div></div>;
}

export function ProductExplorer(){
 const [selected,setSelected]=useState(0);
 const [chapter,setChapter]=useState(0);
 const p=projects[selected];
 const sections=['Problem','Contribution','Engineering'];
 return <div className="product-console"><div className="product-picks" role="group" aria-label="Commercial products">
 {projects.slice(0,3).map((item,i)=><button key={item.slug} aria-pressed={i===selected} onClick={()=>{setSelected(i);setChapter(0)}}>{item.name}</button>)}</div>
 <div className={'product-spread tone-'+selected} key={p.slug}><div className="product-title"><span>{p.category}</span><h3>{p.name}</h3><p>{p.summary}</p><Link href={'/work/'+p.slug}>Read case study →</Link> <a href={p.url}>Visit product ↗</a></div>
 <div className="product-notes"><div className="chapter-picks" role="group" aria-label="Project chapters">{sections.map((label,i)=><button key={label} aria-pressed={i===chapter} onClick={()=>setChapter(i)}>{label}</button>)}</div>
 <div aria-live="polite" className="chapter" key={chapter}><h4>{[p.challenge,p.role,'Key contributions'][chapter]}</h4>{chapter===2?<ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul>:<p>{chapter===0?p.overview:p.solution}</p>}</div></div></div></div>;
}
export function Journey(){
 const [active,setActive]=useState(0);
 const e=experience[active];
 return <div className="journey"><div className="journey-list" role="group" aria-label="Select organization">{experience.map((item,i)=><button key={item.org} aria-pressed={active===i} onClick={()=>setActive(i)}>{item.org}</button>)}</div><div className="journey-note" key={e.org} aria-live="polite"><span className="eyebrow">{e.kind} · {e.date}</span><h3>{e.role}</h3><p>{e.points[0]}</p><Link href={'/experience#role-'+active}>Technical contributions →</Link></div></div>;
}
const stages=[
 ['Discovery','Define who the product serves and what they need to do.','A shared brief'],
 ['Planning','Choose the first release, its boundaries and its dependencies.','A delivery plan'],
 ['Design','Walk through the key screens and decisions together.','A reviewed user flow'],
 ['Development','Build and integrate the agreed features in reviewable increments.','A working application'],
 ['Testing','Check real workflows, error states and access controls.','Acceptance checks'],
 ['Delivery','Review configuration, operating instructions and handover together.','A handover guide']
];
export function Process(){
 const [selected,setSelected]=useState(0);
 return <section className="process"><h2>How we’ll work together</h2><div className="stage-list">{stages.map(([name],i)=><button key={name} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{name}</button>)}</div><div key={selected} aria-live="polite"><h3>{stages[selected][2]}</h3><p>{stages[selected][1]}</p></div></section>;
}

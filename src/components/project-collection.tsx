'use client';
import { flushSync } from 'react-dom';
import { useState } from 'react';
import { projects } from '@/content/data';
import { ProjectCard, projectGroups } from '@/components/project-card';
const filters=['All Projects','Commercial Applications','Full Stack','AI & Machine Learning','Healthcare','FinTech','Cybersecurity','Cloud & DevOps','IoT & Robotics'];
export function ProjectCollection(){const [active,setActive]=useState('All Projects');function choose(category:string){
 if(category===active)return;
 if(!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches){setActive(category);return}
 document.startViewTransition(()=>flushSync(()=>setActive(category)));
 }
 const visible=projects.filter(p=>active==='All Projects'||projectGroups[p.slug]?.includes(active));return <section className="collection" aria-label="Project collection"><div className="filter-bar" role="group" aria-label="Filter projects by category">{filters.map(f=><button key={f} type="button" aria-pressed={active===f} onClick={()=>choose(f)}>{f}</button>)}</div><p className="filter-count" aria-live="polite">Showing {visible.length} {visible.length===1?'project':'projects'} · {active}</p>{visible.length?<>{[['Commercial applications',0,3],['Professional research',3,4],['Independent engineering',4,10],['Academic concepts',10,12]].map(([label,start,end])=>{const group=projects.slice(Number(start),Number(end)).filter(p=>visible.includes(p));return group.length>0&&<section className="directory" key={label}><h2>{label}</h2><div className="directory-grid">{group.map(p=><ProjectCard key={p.slug} project={p} index={projects.indexOf(p)}/>)}</div></section>})}</>:<p className="empty-state">No projects in this category yet. Choose another filter to explore the collection.</p>}</section>}

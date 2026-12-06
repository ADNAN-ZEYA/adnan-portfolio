import type { MetadataRoute } from 'next';
import { projects } from '@/content/data';
export default function sitemap():MetadataRoute.Sitemap {const base=process.env.NEXT_PUBLIC_SITE_URL;if(!base)return [];return ['', '/about','/experience','/work','/services','/contact',...projects.map(p=>`/work/${p.slug}`)].map(path=>({url:new URL(path,base).toString()}))}

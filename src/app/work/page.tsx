import { Intro, ContactCTA } from '@/components/site';
import { ProjectCollection } from '@/components/project-collection';
export const metadata={alternates:process.env.NEXT_PUBLIC_SITE_URL?{canonical:new URL('/work',process.env.NEXT_PUBLIC_SITE_URL).toString()}:undefined,title:'Selected Work',description:'Commercial and independent software projects by Adnan Zeya.'};
export default function Work(){return <><div className="wrap"><Intro eyebrow="12 PROJECTS / 3 COMMERCIAL APPLICATIONS" title="Selected work." description="Explore commercial products, independent builds and early concepts across software, AI, cloud and security."/><ProjectCollection/></div><ContactCTA/></>}

import { HomeContent } from '@/components/site';
export const metadata={alternates:process.env.NEXT_PUBLIC_SITE_URL?{canonical:process.env.NEXT_PUBLIC_SITE_URL}:undefined};
export default function Home(){return <HomeContent/>}

import Link from 'next/link';
export default function NotFound(){return <div className="wrap page-intro missing-page"><span className="eyebrow">404 / NOT FOUND</span><h1>That page isn’t here.</h1><p>Try exploring the selected work instead.</p><Link className="button" href="/work">Explore work →</Link></div>}

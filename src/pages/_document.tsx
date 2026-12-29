import { Head, Html, Main, NextScript } from 'next/document';
import { INDEX_KEY } from '../site/shell';

// Runs before first paint, so a hidden project list doesn't flash up on each visit.
const restore = `try{if(localStorage.getItem('${INDEX_KEY}')==='off')document.documentElement.dataset.index='off'}catch(e){}`;
export default function Document() {
    return <Html lang="en-GB" suppressHydrationWarning><Head>
        <link rel="icon" type="image/png" href="/images/favicon.png"/><link rel="apple-touch-icon" href="/images/apple-touch-icon.png"/><meta name="color-scheme" content="light dark"/><meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff"/><meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a1122"/>
    </Head><body><script dangerouslySetInnerHTML={{ __html: restore }}/><Main/><NextScript/></body></Html>;
}

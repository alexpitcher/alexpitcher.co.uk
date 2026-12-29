import '../css/site.css';
import localFont from 'next/font/local';
import type { AppProps } from 'next/app';
import { Shell } from '../site/shell';

const sans = localFont({ src: '../fonts/instrument-sans.woff2', weight: '400 700', display: 'swap' });
const disp = localFont({ src: '../fonts/gabarito.woff2', weight: '400 900', display: 'swap' });

export default function App({ Component, pageProps }: AppProps) {
    return <>
        <style jsx global>{`:root{--sans:${sans.style.fontFamily},system-ui,sans-serif;--disp:${disp.style.fontFamily},${sans.style.fontFamily},system-ui,sans-serif}`}</style>
        <Shell path={pageProps.path || ''}><Component {...pageProps}/></Shell>
    </>;
}

import Head from 'next/head';
import { NotFound } from '../site/pages';

export default function Missing() {
    return <><Head><title>Page not found | Alex Pitcher</title><meta name="robots" content="noindex"/></Head><NotFound/></>;
}

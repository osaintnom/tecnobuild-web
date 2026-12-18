import { InnerPage, innerMetadata } from '@/views/InnerPages';

export const metadata = innerMetadata('en', 'about');
export default function Page() { return <InnerPage locale="en" page="about" />; }

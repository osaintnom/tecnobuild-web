import { InnerPage, innerMetadata } from '@/views/InnerPages';

export const metadata = innerMetadata('en', 'projects');
export default function Page() { return <InnerPage locale="en" page="projects" />; }

import { InnerPage, innerMetadata } from '@/views/InnerPages';

export const metadata = innerMetadata('en', 'what');
export default function Page() { return <InnerPage locale="en" page="what" />; }

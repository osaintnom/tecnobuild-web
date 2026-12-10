import { QuotePage, quoteMetadata } from '@/views/QuotePage';

export const metadata = quoteMetadata('en');
export default function Page() { return <QuotePage locale="en" />; }

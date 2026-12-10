import { QuotePage, quoteMetadata } from '@/views/QuotePage';

export const metadata = quoteMetadata('es');
export default function Page() { return <QuotePage locale="es" />; }

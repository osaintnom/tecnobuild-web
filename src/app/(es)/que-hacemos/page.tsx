import { InnerPage, innerMetadata } from '@/views/InnerPages';

export const metadata = innerMetadata('es', 'what');
export default function Page() { return <InnerPage locale="es" page="what" />; }

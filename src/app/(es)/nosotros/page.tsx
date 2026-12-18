import { InnerPage, innerMetadata } from '@/views/InnerPages';

export const metadata = innerMetadata('es', 'about');
export default function Page() { return <InnerPage locale="es" page="about" />; }

import { InnerPage, innerMetadata } from '@/views/InnerPages';

export const metadata = innerMetadata('es', 'projects');
export default function Page() { return <InnerPage locale="es" page="projects" />; }

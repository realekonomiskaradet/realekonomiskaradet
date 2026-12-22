import type { APIRoute } from 'astro';
import { kort, rita } from '../../lib/delningsbild';

export const getStaticPaths = () => Object.keys(kort).map((namn) => ({ params: { namn } }));

export const GET: APIRoute = async ({ params }) =>
  new Response(await rita(params.namn!), { headers: { 'Content-Type': 'image/png' } });

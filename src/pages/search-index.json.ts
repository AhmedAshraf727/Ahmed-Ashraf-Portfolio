import type { APIRoute } from 'astro';
import { buildIndex } from '../lib/build-index.ts';

export const GET: APIRoute = () => Response.json(buildIndex());

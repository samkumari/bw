import {MetadataRoute} from 'next';
import {programs} from './data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base='https://www.bridge-way.in';
  const routes=['','/programs','/institutions','/impact','/discovery-lab','/about','/contact'];
  const entries=routes.map(route=>({url:`${base}${route}`,lastModified:new Date()}));
  return [...entries,...programs.map(program=>({url:`${base}/programs/${program.slug}`,lastModified:new Date()}))];
}

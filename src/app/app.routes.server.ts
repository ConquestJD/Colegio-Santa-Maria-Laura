import { RenderMode, ServerRoute } from '@angular/ssr';
import { BLOG_POSTS } from './pages/blog/data/blog-posts';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'blog/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => BLOG_POSTS.map((post) => ({ id: post.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];

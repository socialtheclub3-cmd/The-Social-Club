import { collection, doc, setDoc, deleteDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { blogPosts as defaultBlogPosts } from '../data/blogData';
import type { BlogPost } from '../data/blogData';

export { defaultBlogPosts };

const STORAGE_KEY = 'tsc_blog_database_v2';

const sortNewestFirst = (posts: BlogPost[]): BlogPost[] =>
  [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export const blogService = {
  // Local storage fallback (SSR-safe & always sorted newest first)
  getPostsLocal: (): BlogPost[] => {
    if (typeof window === 'undefined') {
      return sortNewestFirst(defaultBlogPosts);
    }
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return sortNewestFirst(defaultBlogPosts);
      const parsed: BlogPost[] = JSON.parse(data);
      return parsed.length > 0 ? sortNewestFirst(parsed) : sortNewestFirst(defaultBlogPosts);
    } catch {
      return sortNewestFirst(defaultBlogPosts);
    }
  },

  // Subscribe to real-time changes
  subscribe: (callback: (posts: BlogPost[]) => void): (() => void) => {
    const localPosts = blogService.getPostsLocal();
    callback(localPosts);

    if (typeof window === 'undefined') {
      return () => {};
    }

    const update = () => callback(blogService.getPostsLocal());
    window.addEventListener('tsc_blog_updated', update);

    if (db) {
      const unsubscribe = onSnapshot(
        collection(db, 'blog_posts'),
        (snapshot) => {
          let posts = snapshot.docs.map((d) => ({ ...d.data(), id: d.id } as BlogPost));

          // Filter out any unedited legacy post referencing Bloom Fashion
          const hasLegacyRef = posts.some(
            (p) => p.content?.includes('Bloom Fashion') || p.excerpt?.includes('strategies we use')
          );

          if (posts.length === 0 || hasLegacyRef) {
            posts = defaultBlogPosts;
          }

          const sorted = sortNewestFirst(posts);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(sorted));
          callback(sorted);
        },
        () => {
          callback(blogService.getPostsLocal());
        }
      );
      return () => {
        unsubscribe();
        window.removeEventListener('tsc_blog_updated', update);
      };
    }

    return () => window.removeEventListener('tsc_blog_updated', update);
  },

  savePost: async (post: BlogPost): Promise<BlogPost> => {
    if (typeof window !== 'undefined') {
      const posts = blogService.getPostsLocal();
      const existingIdx = posts.findIndex((p) => p.id === post.id);
      if (existingIdx >= 0) {
        posts[existingIdx] = post;
      } else {
        posts.unshift(post);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sortNewestFirst(posts)));
      window.dispatchEvent(new Event('tsc_blog_updated'));
    }

    if (db) {
      try {
        await setDoc(doc(db!, 'blog_posts', post.id), post);
      } catch (e) {
        console.error('Error saving blog to Firestore', e);
      }
    }
    return post;
  },

  deletePost: async (id: string): Promise<void> => {
    if (typeof window !== 'undefined') {
      const posts = blogService.getPostsLocal();
      const filtered = posts.filter((p) => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
      window.dispatchEvent(new Event('tsc_blog_updated'));
    }

    if (db) {
      try {
        await deleteDoc(doc(db!, 'blog_posts', id));
      } catch (e) {
        console.error('Error deleting blog from Firestore', e);
      }
    }
  },
};

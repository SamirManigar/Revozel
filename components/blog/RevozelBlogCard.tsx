import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import type { BlogPost } from '@/types/blog';

export function RevozelBlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden rounded-2xl">
      {post.coverImage && (
        <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9] bg-[#E8F0E6]">
          <Image src={post.coverImage} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        </Link>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#17645F]">
          {post.category || 'Revozel'} ·{' '}
          <time dateTime={post.date}>{format(new Date(post.date), 'MMM d, yyyy')}</time>
        </p>
        <h2 className="mt-2 font-heading text-lg font-bold leading-snug text-[#244C3B]">
          <Link href={`/blog/${post.slug}`} className="hover:text-[#17645F]">
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#657367]">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-block py-1 text-sm font-semibold text-[#17645F] hover:underline"
        >
          Read article →
        </Link>
      </div>
    </article>
  );
}

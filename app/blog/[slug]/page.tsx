import { getPostBySlug, getAllPosts } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { MDXComponents } from '@/components/blog/MDXComponents';
import { format } from 'date-fns';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RevozelBlogCard } from '@/components/blog/RevozelBlogCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const post = getPostBySlug(slug);
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: 'article',
        publishedTime: post.date,
        authors: [post.author?.name || 'Revozel Team'],
        images: post.coverImage ? [{ url: post.coverImage }] : [],
      },
      twitter: {
        card: 'summary_large_image' as const,
        title: post.title,
        description: post.excerpt,
        images: post.coverImage ? [post.coverImage] : [],
      },
    };
  } catch {
    return { title: 'Article not found' };
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  const relatedPosts = getAllPosts()
    .filter(
      (p) =>
        p.slug !== post.slug &&
        (p.category === post.category || p.tags?.some((tag) => post.tags?.includes(tag)))
    )
    .slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 pb-24 sm:px-6 lg:pb-14">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#657367]">
          <Link href="/blog" className="inline-block py-1.5 font-semibold text-[#17645F] hover:underline">
            Blog
          </Link>
          {post.category && (
            <>
              {' / '}
              <Link
                href={`/blog/category/${post.category.toLowerCase().replace(/ /g, '-')}`}
                className="inline-block py-1.5 hover:underline"
              >
                {post.category}
              </Link>
            </>
          )}
        </nav>

        <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#244C3B] sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#657367]">{post.excerpt}</p>
        <p className="mt-4 text-xs font-medium text-[#657367]">
          <time dateTime={post.date}>{format(new Date(post.date), 'MMMM d, yyyy')}</time>
          {' · '}
          {post.author?.name || 'Revozel Team'}
        </p>

        {post.coverImage && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[#E0E2D6] bg-[#E8F0E6]">
            <Image src={post.coverImage} alt="" fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>
        )}

        <article className="prose prose-slate mt-10 max-w-none prose-headings:font-heading prose-headings:text-[#244C3B] prose-a:text-[#17645F] prose-strong:text-[#24352B]">
          <MDXRemote source={post.content} components={MDXComponents} />
        </article>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 border-t border-[#E0E2D6] pt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#657367]">Topics</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog/tags/${tag.toLowerCase().replace(/ /g, '-')}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-[#CDD5C9] bg-[#FFFEFA] px-3 py-1.5 text-xs font-semibold text-[#24352B] hover:bg-[#E8F0E6]"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedPosts.length > 0 && (
          <section className="mt-14">
            <h2 className="font-heading text-xl font-bold text-[#244C3B]">Read next</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <RevozelBlogCard key={related.slug} post={related} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            image: post.coverImage ? [post.coverImage] : [],
            datePublished: post.date,
            author: { '@type': 'Organization', name: post.author?.name || 'Revozel Team' },
          }),
        }}
      />
    </div>
  );
}

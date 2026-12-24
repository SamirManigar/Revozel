import { getPostsByCategory, getAllCategories } from '@/lib/mdx';
import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { RevozelBlogCard } from '@/components/blog/RevozelBlogCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCategories().map((category) => ({
    slug: category.toLowerCase().replace(/ /g, '-'),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const categoryName = slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  return {
    title: `${categoryName} articles`,
    description: `Read the latest ${categoryName} articles on Revozel.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const categoryName = slug.replace(/-/g, ' ');
  const posts = getPostsByCategory(categoryName);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 pb-24 sm:px-6 lg:px-8 lg:pb-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#17645F]">Category</p>
        <h1 className="mt-2 font-heading text-4xl font-extrabold capitalize text-[#244C3B]">
          {categoryName}
        </h1>
        <Link href="/blog" className="mt-3 inline-block py-1.5 text-sm font-semibold text-[#17645F] hover:underline">
          ← All articles
        </Link>
        {posts.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-[#CDD5C9] bg-[#FFFEFA] p-10 text-center text-sm text-[#657367]">
            No articles in this category yet.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <RevozelBlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

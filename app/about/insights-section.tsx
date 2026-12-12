import Link from "next/link";

import { BlogCard, blogGridClassName } from "../blogs/blog-card";
import { SectionIntro } from "../components/page-sections";
import { getBlogs, toBlogSummary } from "../content/blogs";

// The latest posts from Strapi. Renders nothing when there are none (for
// example, when SERVER_URL isn't set), so the page never shows placeholder
// articles.
export async function InsightsSection() {
  const posts = (await getBlogs()).slice(0, 6).map(toBlogSummary);
  if (!posts.length) return null;

  return (
    <section className="bg-[#e8e8e5] py-24 border-t border-[#20202c]/16">
      <div className="site-container">
        <SectionIntro
          eyebrow=""
          title="Thoughts & Insights"
          copy="Perspectives on product engineering, design thinking, and the craft of building serious software."
        />
        <div className={`premium-stagger mt-12 ${blogGridClassName}`}>
          {posts.map((post) => (
            <BlogCard key={post.slug} blog={post} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link
            href="/blogs"
            className="interactive-lift motion-press inline-flex items-center gap-2 border border-[#20202c]/70 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#20202c] transition duration-300 hover:bg-[#20202c] hover:text-[#f4f4f1]"
          >
            View all blogs
          </Link>
        </div>
      </div>
    </section>
  );
}

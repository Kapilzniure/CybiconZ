import { Link, useParams, Navigate } from "react-router-dom";
import SiteShell from "@/components/site/SiteShell";
import { posts } from "@/data/posts";
import SplitText from "@/components/ui/SplitText";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { usePageMeta } from "@/hooks/usePageMeta";

function formatDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  usePageMeta({
    title: post ? `${post.title} — CybiconZ Blog` : "Blog Post",
    description: post?.excerpt ?? "Insights from CybiconZ.",
  });

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <SiteShell>
      {/* HEADER */}
      <section className="relative aurora-hero pt-32 sm:pt-36 pb-14 overflow-hidden">
        <div className="container relative z-10 max-w-3xl">
          <Link
            to="/blog"
            className="font-mono text-[11px] uppercase tracking-widest text-slate-600 hover:text-indigo-600 font-semibold transition-colors"
          >
            ← Back to Blog
          </Link>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold">
              {post.category}
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              {formatDate(post.date)}
            </span>
            <span className="text-slate-300">·</span>
            <span className="font-mono text-[11px] text-slate-500">{post.readTime}</span>
          </div>

          <h1
            className="font-display font-extrabold text-slate-900 mt-5 leading-[1.04]"
            style={{ fontSize: "clamp(32px, 5vw, 56px)", letterSpacing: "-0.04em" }}
          >
            <SplitText as="span">{post.title}</SplitText>
          </h1>

          {post.image && (
            <div className="mt-9 rounded-[20px] overflow-hidden border border-slate-200/90 shadow-md aspect-[16/9]">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* BODY */}
      <section className="bg-white py-14 sm:py-20 border-t border-slate-200/70">
        <div className="container max-w-3xl">
          <p className="text-[19px] text-slate-700 leading-[1.7] italic border-l-4 border-indigo-500 pl-6 mb-10">
            {post.excerpt}
          </p>

          {post.content
            .trim()
            .split(/\n\n+/)
            .map((paragraph, index) => (
              <p
                key={index}
                className="text-[16px] text-slate-600 leading-[1.85] mb-6"
              >
                {paragraph}
              </p>
            ))}

          <div className="mt-14 pt-8 border-t border-slate-200">
            <Link
              to="/blog"
              className="font-mono text-[11px] uppercase tracking-widest text-indigo-600 hover:text-indigo-800 font-semibold transition-colors"
            >
              ← Return to all posts
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </SiteShell>
  );
}

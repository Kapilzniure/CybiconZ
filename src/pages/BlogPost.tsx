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
    title: post ? `${post.title} — CybiconZ Journal` : "Journal",
    description: post?.excerpt ?? "Field notes from CybiconZ.",
  });

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <SiteShell>
      {/* HEADER */}
      <section className="relative studio-stone pt-32 sm:pt-36 pb-14 overflow-hidden">
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />
        <div className="container relative z-10 max-w-3xl">
          <Link
            to="/blog"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5863] hover:text-[#FF4D3D] font-semibold transition-colors"
          >
            ← Back to Journal
          </Link>

          <div className="flex flex-wrap items-center gap-3 mt-7 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="px-2.5 py-1 rounded-[5px] bg-[#111014] text-[#F5F2EC]">
              {post.category}
            </span>
            <span className="text-[#5C5863]">{formatDate(post.date)}</span>
            <span className="text-[#111014]/25">·</span>
            <span className="text-[#5C5863]">{post.readTime}</span>
          </div>

          <h1
            className="font-display font-extrabold text-[#111014] mt-5 leading-[1.02]"
            style={{ fontSize: "clamp(32px, 5vw, 56px)", letterSpacing: "-0.04em" }}
          >
            <SplitText as="span">{post.title}</SplitText>
          </h1>

          {post.image && (
            <div className="mt-9 rounded-[16px] overflow-hidden border border-[#111014]/12 shadow-md aspect-[16/9] bg-[#0C0B0E]">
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
      <section className="bg-[#FBF9F5] py-14 sm:py-20 border-t border-[#111014]/10">
        <div className="container max-w-3xl">
          <p className="text-[19px] text-[#111014] leading-[1.68] border-l-2 border-[#FF4D3D] pl-6 mb-10 font-medium">
            {post.excerpt}
          </p>

          {post.content
            .trim()
            .split(/\n\n+/)
            .map((paragraph, index) => (
              <p
                key={index}
                className="text-[16px] text-[#5C5863] leading-[1.85] mb-6"
              >
                {paragraph}
              </p>
            ))}

          <div className="mt-14 pt-8 border-t border-[#111014]/12">
            <Link
              to="/blog"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D3D] hover:text-[#111014] font-semibold transition-colors"
            >
              ← Return to all articles
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </SiteShell>
  );
}

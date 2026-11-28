import SiteShell from "@/components/site/SiteShell";
import PostCard from "@/components/sections/PostCard";
import { posts } from "@/data/posts";
import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Blog() {
  usePageMeta({
    title: "Blog — Practical Insights on Web, E-Commerce & Digital Growth",
    description:
      "Honest, practical guides from CybiconZ on websites that convert, e-commerce strategy, and growing a modern business online.",
  });

  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative aurora-hero pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-overlay pointer-events-none opacity-80" />
        <div className="container relative z-10">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="w-6 h-[2.5px] rounded-full"
              style={{ background: "linear-gradient(90deg, #4F46E5, #EC4899)" }}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-600 font-semibold">
              Blog &amp; Insights
            </span>
          </div>

          <h1
            className="font-display font-extrabold text-slate-900 leading-[0.94] max-w-4xl"
            style={{ fontSize: "clamp(40px, 6.5vw, 76px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span" className="block">
              Insights from
            </SplitText>
            <SplitText as="span" className="block" innerClassName="text-gradient" delay={0.18}>
              the studio.
            </SplitText>
          </h1>

          <p className="text-slate-600 text-[17px] mt-6 max-w-xl leading-[1.75]">
            Straightforward thinking on digital products, conversion strategy, e-commerce, and growing a business online.
          </p>
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-slate-200/70">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <PostCard post={post} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </SiteShell>
  );
}

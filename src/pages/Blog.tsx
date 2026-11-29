import SiteShell from "@/components/site/SiteShell";
import PostCard from "@/components/sections/PostCard";
import { posts } from "@/data/posts";
import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Blog() {
  usePageMeta({
    title: "Journal — Practical Insights on Web, E-Commerce, AI & Growth | CybiconZ",
    description:
      "Field notes from CybiconZ on high-converting web architecture, e-commerce margins, conversion strategy, and full-funnel digital growth.",
  });

  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative studio-stone pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />
        <div className="container relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-5">
            Journal &amp; Field Notes
          </p>

          <h1
            className="font-display font-extrabold text-[#111014] leading-[0.91] max-w-4xl"
            style={{ fontSize: "clamp(40px, 6.6vw, 82px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span" className="block">
              Insights from
            </SplitText>
            <SplitText as="span" className="block" innerClassName="text-[#111014]/45" delay={0.16}>
              the CybiconZ team.
            </SplitText>
          </h1>

          <p className="text-[#5C5863] text-[17px] mt-6 max-w-xl leading-[1.7]">
            Practical strategy on web engineering, e-commerce margins, conversion systems, and full-funnel digital growth.
          </p>
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="py-16 sm:py-24 studio-stone-alt border-t border-[#111014]/10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

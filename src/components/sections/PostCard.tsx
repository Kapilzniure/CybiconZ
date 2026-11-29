import { Link } from "react-router-dom";
import type { Post } from "@/data/posts";
import { ArrowUpRight } from "lucide-react";

function formatDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function PostCard({ post }: { post: Post; featured?: boolean }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group h-full flex flex-col rounded-[16px] overflow-hidden editorial-card hover:border-[#FF4D3D]/60 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="aspect-[16/9] overflow-hidden relative bg-[#0C0B0E]">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(12,11,14,0.65) 0%, transparent 55%)",
          }}
        />
        <span className="absolute top-4 left-4 text-[#F5F2EC] bg-[#0C0B0E]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold px-3 py-1 rounded-[6px] uppercase tracking-[0.16em]">
          {post.category}
        </span>
      </div>

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-[#FBF9F5]">
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5C5863] mb-2.5">
            {formatDate(post.date)} · {post.readTime}
          </div>
          <h3 className="font-display font-extrabold text-[#111014] text-[22px] leading-snug group-hover:text-[#FF4D3D] transition-colors">
            {post.title}
          </h3>
          <p className="text-[14.5px] text-[#5C5863] leading-relaxed mt-3 line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#111014]/10 flex items-center justify-between text-[#111014] group-hover:text-[#FF4D3D] font-mono text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors">
          <span>Read article</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}

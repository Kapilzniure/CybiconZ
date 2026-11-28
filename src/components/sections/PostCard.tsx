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
      className="group h-full flex flex-col rounded-[20px] overflow-hidden bg-white border border-slate-200/90 shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:border-indigo-300 hover:shadow-[0_20px_48px_rgba(79,70,229,0.12)] hover:-translate-y-1 transition-all duration-300"
    >
      <div className="aspect-[16/9] overflow-hidden relative bg-slate-100">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <span
          className="absolute top-4 left-4 text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm"
          style={{ background: "linear-gradient(135deg, #4F46E5, #06B6D4)" }}
        >
          {post.category}
        </span>
      </div>

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div className="font-mono text-[11px] text-slate-500 mb-2.5">
            {formatDate(post.date)} · {post.readTime}
          </div>
          <h3 className="font-display font-bold text-slate-900 text-[21px] leading-snug group-hover:text-indigo-700 transition-colors">
            {post.title}
          </h3>
          <p className="text-[14px] text-slate-600 leading-relaxed mt-3 line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-indigo-600 font-mono text-[11px] font-bold uppercase tracking-wider">
          <span>Read article</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}

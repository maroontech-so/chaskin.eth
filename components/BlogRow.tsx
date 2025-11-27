'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Thought } from "@/lib/data";
import { cn } from "@/lib/utils";

const rowVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, type: "spring", stiffness: 200 }
  })
};

type BlogRowProps = {
  thought: Thought;
  index: number;
};

export function BlogRow({ thought, index }: BlogRowProps) {
  return (
    <motion.li
      variants={rowVariants}
      custom={index}
      whileHover={{ scale: 1.01, x: 6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="relative"
    >
      <Link
        href={`https://mirror.xyz/chaskin.eth/${thought.slug}`}
        target="_blank"
        rel="noreferrer"
        className={cn(
          "group relative flex items-start justify-between overflow-hidden rounded-2xl border border-zinc-200/70 bg-white/80 px-5 py-4",
          "shadow-sm transition hover:border-transparent"
        )}
      >
        <motion.span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          animate={{ x: ["-120%", "120%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            {thought.date}
          </p>
          <h4 className="mt-1 text-xl font-semibold text-zinc-900">
            {thought.title}
          </h4>
          <p className="mt-1 text-sm text-zinc-500">{thought.summary}</p>
        </div>
        <div className="relative flex flex-col items-end gap-3">
          <motion.span
            className="text-xs font-medium text-zinc-500"
            whileHover={{ rotateX: 360 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {thought.readTime}
          </motion.span>
          <motion.span
            className="rounded-full border border-zinc-200/60 p-2 text-zinc-400"
            whileHover={{ rotate: 45, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </motion.span>
        </div>
      </Link>
    </motion.li>
  );
}


'use client';

import { motion } from "framer-motion";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { Talk } from "@/lib/data";
import { cn } from "@/lib/utils";

const cardVariants = {
  hidden: { scale: 1, rotateX: "0deg", rotateY: "0deg", opacity: 0, y: 24 },
  visible: { scale: 1, rotateX: "0deg", rotateY: "0deg", opacity: 1, y: 0 },
  hover: {
    scale: 1.02,
    rotateX: "2deg",
    rotateY: "-1deg",
    boxShadow: "0 25px 55px rgba(99,102,241,0.25)"
  }
};

type TalkCardProps = {
  talk: Talk;
};

const MotionAnchor = motion.a;

export function TalkCard({ talk }: TalkCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className={cn(
        "gradient-border relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl bg-white/80 p-5 shadow-sm",
        "backdrop-blur-md transition"
      )}
    >
      <motion.span
        aria-hidden
        className="absolute inset-[-1px] rounded-[inherit] bg-gradient-to-r from-indigo-400/80 via-purple-400/60 to-pink-400/80 opacity-40"
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative flex items-center justify-between text-xs uppercase tracking-[0.2em] text-zinc-500">
        <motion.span
          variants={{
            rest: { color: "#71717a" },
            hover: { color: "#4f46e5" }
          }}
        >
          {talk.event}
        </motion.span>
        <span>{talk.date}</span>
      </div>

      <h3 className="relative text-2xl font-semibold text-zinc-900">
        {talk.title}
      </h3>

      {talk.location ? (
        <motion.p
          className="relative text-sm text-zinc-500"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 10, repeat: Infinity }}
        >
          {talk.location}
        </motion.p>
      ) : null}

      <div className="relative mt-auto flex flex-wrap items-center gap-3">
        <MotionAnchor
          href={talk.link}
          target="_blank"
          rel="noreferrer"
          className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-transparent bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-sm font-medium text-white shadow-glow"
          whileTap={{ scale: 0.96 }}
          whileHover={{ boxShadow: "0 20px 40px rgba(99,102,241,0.35)" }}
        >
          <motion.span
            aria-hidden
            className="absolute inset-0"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.4), transparent 60%)" }}
            animate={{ scale: [0, 1.3], opacity: [0.4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          <span className="relative">Watch</span>
          <ArrowUpRight className="relative h-4 w-4" aria-hidden />
        </MotionAnchor>

        {talk.video ? (
          <motion.div
            className="inline-flex items-center gap-1 rounded-full border border-indigo-200/60 bg-indigo-50/40 px-3 py-1 text-xs font-medium text-indigo-600"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden />
            </motion.span>
            Video ready
          </motion.div>
        ) : null}
      </div>
    </motion.article>
  );
}


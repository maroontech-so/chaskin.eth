'use client';

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  animate
} from "framer-motion";
import Image from "next/image";
import {
  hero,
  talks,
  thoughts,
  marqueePhrases,
  stats,
  labs,
  testimonials,
  pressBadges
} from "@/lib/data";
import { TalkCard } from "@/components/TalkCard";
import { BlogRow } from "@/components/BlogRow";
import { cn } from "@/lib/utils";

const heroWordVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: (index: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: index * 0.08, type: "spring", stiffness: 140 }
  })
};

export default function HomePage() {
  const mainRef = useRef<HTMLElement | null>(null);
  const talksRef = useRef<HTMLElement | null>(null);
  const thoughtsRef = useRef<HTMLElement | null>(null);
  const labsRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: mainRef,
    offset: ["start start", "end end"]
  });

  const { scrollYProgress: talksProgress } = useScroll({
    target: talksRef,
    offset: ["start end", "end start"]
  });

  const { scrollYProgress: thoughtsProgress } = useScroll({
    target: thoughtsRef,
    offset: ["start end", "end start"]
  });

  const { scrollYProgress: labsProgress } = useScroll({
    target: labsRef,
    offset: ["start end", "end start"]
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const talkTilt = useTransform(talksProgress, [0, 1], ["6deg", "-4deg"]);
  const thoughtOffset = useTransform(thoughtsProgress, [0, 1], ["0%", "-8%"]);
  const labsParallax = useTransform(labsProgress, [0, 1], ["-4%", "4%"]);

  const heroWords = hero.headline.split(" ");

  return (
    <motion.main
      ref={mainRef}
      className="relative mx-auto flex min-h-screen max-w-5xl flex-col gap-20 px-6 pb-32 pt-16 sm:px-8 lg:px-0"
      initial="hidden"
      animate="visible"
    >
      <ScrollProgress width={progressWidth} />
       <Navigation progress={scrollYProgress} />
      <BackgroundAccent />
      <FloatingParticles />
      <VibeTicker />

      <motion.section
        id="hero"
        className="relative overflow-hidden rounded-[40px] border border-white/60 bg-white/80 px-8 py-12 shadow-lg shadow-purple-200/40 backdrop-blur-xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 18 }}
      >
        <HeroBeam />

        <div className="flex flex-col gap-12 sm:flex-row sm:items-center">
          <motion.div
            className="relative mx-auto h-44 w-44 shrink-0 overflow-hidden rounded-full border border-white/70 bg-gradient-to-br from-indigo-200 via-purple-100 to-pink-100 shadow-inner shadow-purple-200"
            animate={{ scale: [1, 1.04, 1], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="https://avatars.githubusercontent.com/u/1?v=4"
              alt="Chaskin avatar placeholder"
              width={256}
              height={256}
              className="h-full w-full object-cover"
              priority
            />
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400/40 via-transparent to-purple-500/40"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <div className="relative space-y-6 text-center sm:text-left">
            <AnimatedLabel text="Chaskin Protocol" />
            <h1 className="text-4xl font-semibold text-zinc-900 sm:text-5xl">
              {heroWords.map((word, index) => (
                <motion.span
                  key={word + index}
                  className="inline-block px-1"
                  variants={heroWordVariants}
                  initial="hidden"
                  animate="visible"
                  custom={index}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p
              className="text-lg text-zinc-600"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {hero.bio}
            </motion.p>
            <OrbitingBadges />
          </div>
        </div>
      </motion.section>

      <AnimatedDivider />

      <StatsGrid />

      <AnimatedDivider />

      <motion.section
        id="labs"
        ref={labsRef}
        className="space-y-8"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <SectionHeading
          label="Labs"
          title="Playful pilots"
          subtitle="Live drops & private betas"
        />

        <LabsShowcase offset={labsParallax} />
      </motion.section>

      <AnimatedDivider />

      <motion.section
        id="talks"
        ref={talksRef}
        className="space-y-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <SectionHeading
          label="Speaking & Talks"
          title="Broadcast the protocol"
          subtitle="Hand-picked highlights"
        />

        <motion.div
          className="grid gap-5 sm:grid-cols-2"
          style={{ rotateX: talkTilt }}
        >
          {talks.map((talk) => (
            <TalkCard key={talk.title} talk={talk} />
          ))}
        </motion.div>
      </motion.section>

      <AnimatedDivider />

      <motion.section
        id="thoughts"
        ref={thoughtsRef}
        className="space-y-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <SectionHeading
          label="Thoughts"
          title="Micro essays, high signal"
          subtitle="MDX-ready content"
        />

        <motion.ul
          className="space-y-4"
          style={{ y: thoughtOffset }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {thoughts.map((thought, index) => (
            <BlogRow key={thought.slug} thought={thought} index={index} />
          ))}
        </motion.ul>
      </motion.section>

      <AnimatedDivider />

      <Testimonials />

      <AnimatedDivider />

      <PressMarquee />

      <AnimatedDivider />

      <CallToAction />
    </motion.main>
  );
}

function BackgroundAccent() {
  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-10",
        "mx-auto h-[520px] max-w-5xl rounded-[50px] bg-gradient-to-r from-indigo-100 via-white to-purple-100 opacity-70"
      )}
      animate={{
        backgroundPosition: ["0% 0%", "30% 20%", "0% 0%"]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="radial-fade absolute inset-0 bg-dot-grid opacity-60"
        animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function ScrollProgress({ width }: { width: MotionValue<string> }) {
  return (
    <motion.span
      aria-hidden
      className="fixed left-0 top-0 z-50 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 shadow-glow"
      style={{ width }}
    />
  );
}

function AnimatedLabel({ text }: { text: string }) {
  return (
    <span className="relative inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-zinc-500">
      <motion.span
        className="h-px w-6 bg-gradient-to-r from-zinc-300 to-indigo-400"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.2 }}
      />
      {text}
    </span>
  );
}

function OrbitingBadges() {
  const badges = ["Simple but fun", "Talks onchain", "Physics-based UI"];
  return (
    <motion.div
      className="flex flex-wrap justify-center gap-3 sm:justify-start"
      animate={{ rotate: [0, 2, -2, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    >
      {badges.map((text, index) => (
        <Badge key={text} text={text} index={index} />
      ))}
    </motion.div>
  );
}

function Badge({ text, index }: { text: string; index: number }) {
  return (
    <motion.span
      className="rounded-full border border-indigo-100/80 bg-indigo-50/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 shadow-sm"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.08 }}
      whileHover={{ y: -6, scale: 1.05 }}
    >
      {text}
    </motion.span>
  );
}

function SectionHeading({
  label,
  title,
  subtitle
}: {
  label: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <AnimatedLabel text={label} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <motion.h2
          className="text-3xl font-semibold text-zinc-900"
          initial={{ backgroundSize: "0% 100%" }}
          whileInView={{ backgroundSize: "100% 100%" }}
          viewport={{ once: true }}
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(99,102,241,0.25), rgba(168,85,247,0.35))",
            backgroundRepeat: "no-repeat"
          }}
        >
          {title}
        </motion.h2>
        <motion.span
          className="text-sm text-zinc-500"
          initial={{ x: 10, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          {subtitle}
        </motion.span>
      </div>
    </div>
  );
}

function AnimatedDivider() {
  return (
    <motion.div
      className="relative mx-auto h-px w-full max-w-4xl overflow-hidden rounded-full bg-zinc-200"
      initial={{ width: "40%" }}
      whileInView={{ width: "100%" }}
      viewport={{ once: true }}
    >
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
        animate={{ x: ["-50%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}

function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, index) => ({
        id: index,
        size: 120 + index * 8,
        top: Math.random() * 80,
        left: Math.random() * 70 + 10,
        delay: Math.random() * 4
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-indigo-100/40 via-white/20 to-purple-200/30 blur-3xl"
          style={{
            top: `${particle.top}%`,
            left: `${particle.left}%`,
            width: particle.size,
            height: particle.size
          }}
          animate={{ y: ["0%", "-4%", "0%"], opacity: [0.2, 0.5, 0.3] }}
          transition={{
            duration: 10 + particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay
          }}
        />
      ))}
    </div>
  );
}

function HeroBeam() {
  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 -z-10"
      animate={{ rotate: [0, 2, -2, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-x-10 top-10 h-40 rounded-full bg-gradient-to-r from-indigo-100 via-white to-purple-100 opacity-70 blur-3xl" />
      <motion.div
        className="absolute inset-x-5 top-0 h-2 rounded-full bg-gradient-to-r from-indigo-400/40 to-purple-500/40"
        animate={{ x: ["-20%", "120%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}

function CallToAction() {
  return (
    <motion.section
      id="contact"
      className="relative overflow-hidden rounded-[32px] border border-indigo-100/60 bg-gradient-to-br from-white via-indigo-50 to-purple-50 px-8 py-10 shadow-lg"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 120 }}
    >
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-200/20 to-purple-200/20"
        animate={{ backgroundPosition: ["0% 0%", "50% 50%", "0% 0%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="space-y-4">
        <AnimatedLabel text="Next drop" />
        <h3 className="text-2xl font-semibold text-zinc-900">
          Want slides, workshops, or collabs?
        </h3>
        <p className="max-w-2xl text-sm text-zinc-600">
          Every talk ships like a protocol upgrade. Ping me with your wildest
          coordination challenges and let&apos;s make them playful.
        </p>
        <motion.button
          className="inline-flex items-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-glow"
          animate={{ scale: [1, 1.03, 1], rotate: [0, 1, -1, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.06 }}
        >
          drop a line
        </motion.button>
      </div>
    </motion.section>
  );
}

const navLinks = [
  { label: "Intro", href: "#hero" },
  { label: "Labs", href: "#labs" },
  { label: "Talks", href: "#talks" },
  { label: "Thoughts", href: "#thoughts" },
  { label: "Contact", href: "#contact" }
];

function Navigation({ progress }: { progress: MotionValue<number> }) {
  const navBg = useTransform(
    progress,
    [0, 0.2],
    ["rgba(244,244,245,0)", "rgba(244,244,245,0.9)"]
  );
  const navBorder = useTransform(
    progress,
    [0, 0.2],
    ["rgba(255,255,255,0)", "rgba(255,255,255,0.35)"]
  );
  const [active, setActive] = useState(navLinks[0].href);

  return (
    <motion.nav
      className="fixed left-1/2 top-6 z-40 flex -translate-x-1/2 gap-3 rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-zinc-500 shadow-lg shadow-purple-200/40 backdrop-blur-md"
      style={{ backgroundColor: navBg, borderColor: navBorder }}
    >
      {navLinks.map((link) => (
        <motion.a
          key={link.href}
          href={link.href}
          className="relative px-3 py-1"
          onClick={() => setActive(link.href)}
          whileHover={{ color: "#4f46e5" }}
        >
          {link.label}
          {active === link.href ? (
            <motion.span
              layoutId="nav-indicator"
              className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
            />
          ) : null}
        </motion.a>
      ))}
    </motion.nav>
  );
}

function VibeTicker() {
  const duplicated = [...marqueePhrases, ...marqueePhrases];
  return (
    <div className="relative mx-auto mt-24 w-full max-w-5xl overflow-hidden rounded-full border border-white/60 bg-white/80 py-3 shadow">
      <motion.div
        className="flex gap-6 whitespace-nowrap text-[0.6rem] uppercase tracking-[0.6em] text-zinc-400"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {duplicated.map((phrase, index) => (
          <span key={phrase + index}>✦ {phrase}</span>
        ))}
      </motion.div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}

function StatsGrid() {
  return (
    <motion.section
      className="grid gap-4 rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-lg shadow-purple-200/40 sm:grid-cols-2"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 120 }}
    >
      {stats.map((stat, index) => (
        <StatCard key={stat.label} stat={stat} index={index} />
      ))}
    </motion.section>
  );
}

function StatCard({
  stat,
  index
}: {
  stat: (typeof stats)[number];
  index: number;
}) {
  return (
    <motion.article
      className="relative overflow-hidden rounded-3xl border border-zinc-100/80 bg-gradient-to-br from-white to-zinc-50 p-5"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-indigo-100/40 via-transparent to-purple-100/40"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
      <p className="text-sm font-medium uppercase tracking-[0.4em] text-zinc-400">
        {stat.label}
      </p>
      <p className="mt-2 text-sm text-zinc-500">{stat.description}</p>
    </motion.article>
  );
}

function AnimatedCounter({
  value,
  suffix = ""
}: {
  value: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest)}${suffix}`);
      }
    });
    return () => controls.stop();
  }, [value, suffix]);

  return <span className="text-5xl font-semibold text-zinc-900">{display}</span>;
}

function LabsShowcase({ offset }: { offset: MotionValue<string> }) {
  return (
    <motion.div className="grid gap-6 md:grid-cols-3" style={{ y: offset }}>
      {labs.map((lab, index) => (
        <LabCard key={lab.title} lab={lab} index={index} />
      ))}
    </motion.div>
  );
}

function LabCard({
  lab,
  index
}: {
  lab: (typeof labs)[number];
  index: number;
}) {
  const statusColors = {
    shipping: "from-emerald-400 to-emerald-500",
    prototype: "from-amber-400 to-amber-500",
    "in-research": "from-sky-400 to-sky-500"
  } as const;

  return (
    <motion.article
      className="relative flex h-full flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg"
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 160 }}
      whileHover={{ y: -8 }}
    >
      <motion.span
        className={cn(
          "inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white",
          statusColors[lab.status]
        )}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        {lab.status}
      </motion.span>
      <h3 className="text-2xl font-semibold text-zinc-900">{lab.title}</h3>
      <p className="text-sm text-zinc-600">{lab.description}</p>
      <motion.span
        className="text-xs font-medium uppercase tracking-[0.4em] text-indigo-500"
        animate={{ letterSpacing: ["0.3em", "0.5em", "0.3em"] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        {lab.tag}
      </motion.span>
      <motion.a
        href={lab.link}
        target="_blank"
        rel="noreferrer"
        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
        whileHover={{ x: 6 }}
      >
        Explore drop →
      </motion.a>
    </motion.article>
  );
}

function Testimonials() {
  return (
    <motion.section
      className="grid gap-6 rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-lg shadow-purple-200/40 md:grid-cols-3"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 120 }}
    >
      {testimonials.map((testimonial, index) => (
        <QuoteCard key={testimonial.name} testimonial={testimonial} index={index} />
      ))}
    </motion.section>
  );
}

function QuoteCard({
  testimonial,
  index
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
}) {
  return (
    <motion.article
      className="relative flex h-full flex-col gap-4 rounded-3xl border border-zinc-100 bg-gradient-to-br from-white to-zinc-50 p-5"
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 180 }}
    >
      <motion.span
        aria-hidden
        className="text-5xl text-indigo-200"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        “
      </motion.span>
      <p className="text-sm text-zinc-600">{testimonial.quote}</p>
      <div className="mt-auto">
        <p className="font-semibold text-zinc-900">{testimonial.name}</p>
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
          {testimonial.role}
        </p>
      </div>
    </motion.article>
  );
}

function PressMarquee() {
  const duplicated = [...pressBadges, ...pressBadges];
  return (
    <motion.section
      className="relative overflow-hidden rounded-[32px] border border-white/60 bg-white/80 p-4 shadow-lg"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 120 }}
    >
      <motion.div
        className="flex gap-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {duplicated.map((badge, index) => (
          <motion.a
            key={badge.name + index}
            href={badge.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-zinc-200/60 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500"
            whileHover={{ scale: 1.05, color: "#4f46e5" }}
          >
            {badge.name}
          </motion.a>
        ))}
      </motion.div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
    </motion.section>
  );
}


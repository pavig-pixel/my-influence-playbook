import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Users,
  Network,
  MessageCircle,
  Scale,
  Target,
  Sparkles,
  Heart,
  Star,
  Crown,
  Gem,
  Wand2,
  Shield,
  Rocket,
  Eye,
} from "lucide-react";

const sections = [
  { id: "style", label: "My Style" },
  { id: "concepts", label: "Core Ideas" },
  { id: "blindspots", label: "Blind Spots" },
  { id: "rules", label: "Action Plan" },
  { id: "future", label: "Reminders" },
  { id: "ai", label: "AI Disclosure" },
];

const courseIdeas = [
  {
    title: "Coalitions",
    icon: Users,
    tag: "Soft Power",
    prompt:
      "Success rarely happens alone. I need to understand who matters before the final decision happens and have the meeting before the meeting.",
  },
  {
    title: "Networks",
    icon: Network,
    tag: "Soft Power",
    prompt:
      "Relationships are not last-minute tools. They are long-term investments built through consistency, kindness, and staying connected before I need anything.",
  },
  {
    title: "Persuasion",
    icon: MessageCircle,
    tag: "Ethos + Logos + Pathos",
    prompt:
      "People remember stories and emotion more than facts alone. I want my ideas to be simple, concrete, credible, and sticky.",
  },
  {
    title: "Ethics + Pragmatism",
    icon: Scale,
    tag: "Principles",
    prompt:
      "Being effective matters, but I need to know which lines I will not cross. Influence without ethics becomes manipulation.",
  },
  {
    title: "Leverage Inventory",
    icon: Brain,
    tag: "Self Awareness",
    prompt:
      "My LI style showed me that I can push through pressure, but I need to grow in situation awareness, patience, and strategic thinking.",
  },
  {
    title: "Change",
    icon: Target,
    tag: "Leadership",
    prompt:
      "Resistance is normal. People fear uncertainty, loss of control, and disruption. I want to help people feel included and respected.",
  },
];

const blindSpots = [
  {
    title: "When I move too fast",
    icon: Rocket,
    text:
      "I often jump into solving problems quickly, especially when I feel responsible. That helps me get things done, but it can also make me miss the politics, emotions, or relationships underneath the situation.",
  },
  {
    title: "When I avoid networking",
    icon: Network,
    text:
      "When I am overwhelmed, networking can feel less urgent than school, leadership work, or studying. But relationships are built over time, not only when I need help.",
  },
  {
    title: "When I rely only on logic",
    icon: Brain,
    text:
      "I naturally think facts and hard work should be enough. But people are moved by trust, emotion, stories, timing, and feeling understood.",
  },
];

const rules = [
  {
    rule: "Have the meeting before the meeting.",
    detail: "Build support early. Understand concerns privately before the formal decision moment.",
  },
  {
    rule: "Get to know people before I need them.",
    detail: "Treat relationships like a way of life, not a last-minute strategy.",
  },
  {
    rule: "Use stories, not just facts.",
    detail: "Make the message simple, emotional, concrete, and memorable.",
  },
  {
    rule: "Pause and check the ethical line.",
    detail: "Before choosing the pragmatic option, ask if it matches the person I want to become.",
  },
  {
    rule: "Use the right tool for the situation.",
    detail: "Do not rely only on my default habits. Practice being more flexible and more multiple.",
  },
];

const reminders = [
  "You do not need permission to lead. You need purpose.",
  "People remember how you made them feel.",
  "Progress over perfection.",
  "Discomfort is where growth lives.",
  "You are building your future self every day.",
  "Influence is learned. Practice it.",
];

function SparkleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-pink-300/40 blur-3xl" />
      <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-fuchsia-300/35 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-rose-300/35 blur-3xl" />
      {Array.from({ length: 42 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-pulse text-pink-300/80"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 19) % 100}%`,
            animationDelay: `${(i % 7) * 0.25}s`,
            fontSize: `${10 + (i % 5) * 4}px`,
          }}
        >
          ✦
        </div>
      ))}
    </div>
  );
}

export default function MyInfluencePlaybook() {
  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-pink-50 via-rose-100 to-fuchsia-100 text-rose-950">
      <SparkleBackground />

      <header className="sticky top-0 z-50 border-b border-pink-200/70 bg-white/70 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 to-fuchsia-600 text-white shadow-lg shadow-pink-300/60">
              <Crown className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-pink-500">MDM Spring 2026</p>
              <h1 className="text-xl font-black tracking-tight text-rose-900">My Influence Playbook</h1>
            </div>
          </div>
          <nav className="hidden gap-1 md:flex">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                <Button variant="ghost" className="rounded-full px-4 text-sm font-bold text-rose-700 hover:bg-pink-100 hover:text-pink-700">
                  {section.label}
                </Button>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-10">
        <section className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/55 p-8 shadow-2xl shadow-pink-300/30 backdrop-blur-xl md:p-12">
          <div className="absolute right-8 top-8 rotate-12 rounded-3xl border border-pink-200 bg-pink-100/80 p-5 shadow-xl shadow-pink-200/60 hidden md:block">
            <p className="font-serif text-2xl italic text-rose-600">future me is</p>
            <p className="font-serif text-2xl italic text-rose-600">counting on</p>
            <p className="font-serif text-2xl italic text-rose-600">today's choices</p>
            <Heart className="ml-auto mt-2 h-6 w-6 fill-pink-400 text-pink-400" />
          </div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-5 py-2 text-sm font-bold text-pink-700 shadow-lg shadow-pink-200/50">
              <Sparkles className="h-4 w-4 fill-pink-400 text-pink-500" />
              A sparkly guide for future me
            </div>
            <p className="font-serif text-4xl italic text-pink-500 md:text-6xl">My</p>
            <h2 className="bg-gradient-to-r from-rose-700 via-pink-500 to-fuchsia-600 bg-clip-text text-6xl font-black uppercase tracking-tight text-transparent drop-shadow-sm md:text-8xl">
              Influence Playbook
            </h2>
            <div className="mt-5 inline-flex rounded-full border border-pink-300 bg-white/80 px-5 py-3 text-sm font-black uppercase tracking-wide text-pink-700 shadow-lg shadow-pink-200/60">
              Influence is not who I am. It is what I choose to practice.
            </div>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-rose-800">
              This course changed how I think about leadership, relationships, and power. I used to think influence mostly came from hard work and results. Now I see that timing, coalitions, networks, persuasion, ethics, and situation awareness matter just as much. This playbook is a reminder to future me: do not just work hard. Lead with purpose, read the room, build trust, and choose the right influence tool for the moment.
            </p>
            <a href="#rules">
              <Button className="mt-7 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-600 px-7 py-6 text-base font-black text-white shadow-xl shadow-pink-300/60 hover:scale-105">
                Go to my action plan <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </motion.div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.35fr_0.95fr]">
          <Card className="rounded-[2rem] border-pink-200/80 bg-white/70 shadow-xl shadow-pink-200/40 backdrop-blur-xl">
            <CardContent className="p-7">
              <div className="mb-4 flex items-center gap-2 text-pink-600">
                <Heart className="h-6 w-6 fill-pink-400" />
                <h3 className="font-serif text-3xl italic">Why this playbook?</h3>
              </div>
              <p className="leading-8 text-rose-800">
                This is my personal distillation of the most useful lessons from Managerial Decision Making. It is not just a summary. It is a toolkit, a mirror, and a promise to myself to keep growing, leading, and making an impact.
              </p>
              <div className="mt-6 rounded-3xl bg-pink-50 p-4 text-sm font-semibold text-pink-700 ring-1 ring-pink-200">
                <Sparkles className="mb-2 h-5 w-5" />
                I am both the influencer and the influencee here.
              </div>
            </CardContent>
          </Card>

          <Card id="style" className="rounded-[2rem] border-pink-200/80 bg-white/75 shadow-xl shadow-pink-200/40 backdrop-blur-xl">
            <CardContent className="p-7">
              <div className="mb-4 flex items-center justify-center gap-2 text-pink-600">
                <Gem className="h-6 w-6" />
                <h3 className="text-center font-serif text-3xl italic">My Influence Style</h3>
                <Gem className="h-6 w-6" />
              </div>
              <div className="rounded-3xl bg-gradient-to-br from-pink-50 to-fuchsia-50 p-5 ring-1 ring-pink-200">
                <p className="text-center text-sm font-black uppercase text-rose-700">My LI Result: Hammer–Scarecrow</p>
                <p className="mt-4 leading-7 text-rose-800">
                  My style showed that I naturally lean toward hard power more than smart power. I step up quickly, take control, work hard, tolerate pressure, and push through difficult situations. This has helped me balance leadership, school, CPA exams, and work responsibilities. But it also means I can move too quickly into action without slowing down to read the room.
                </p>
                <p className="mt-4 leading-7 text-rose-800">
                  I want to grow by strengthening situation awareness, intentionality, patience, and logos. My goal is not to lose my drive. My goal is to pair it with strategy.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-pink-200/80 bg-white/70 shadow-xl shadow-pink-200/40 backdrop-blur-xl">
            <CardContent className="p-7">
              <div className="mb-4 flex items-center gap-2 text-pink-600">
                <Star className="h-6 w-6 fill-pink-400" />
                <h3 className="font-serif text-3xl italic">Sticky Reminder</h3>
              </div>
              <div className="rounded-[2rem] border border-pink-200 bg-gradient-to-br from-pink-100 to-white p-6 text-center shadow-inner">
                <Heart className="mx-auto mb-4 h-16 w-16 fill-pink-400 text-pink-500" />
                <p className="text-2xl font-black text-pink-600">I have influence.</p>
                <p className="text-2xl font-black text-pink-600">I choose how I use it.</p>
              </div>
              <div className="mt-5 space-y-3 text-sm font-semibold text-rose-800">
                <p>💕 What does the other person care about?</p>
                <p>💕 Who else matters in this decision?</p>
                <p>💕 Is this soft, hard, or smart power?</p>
                <p>💕 What ethical line will I not cross?</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="concepts" className="mt-8 rounded-[2rem] border border-pink-200 bg-white/65 p-7 shadow-xl shadow-pink-200/40 backdrop-blur-xl">
          <h2 className="text-center font-serif text-4xl italic text-pink-600">Core Concepts I’ll Never Forget</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {courseIdeas.map((idea) => {
              const Icon = idea.icon;
              return (
                <Card key={idea.title} className="group rounded-[1.75rem] border-pink-200/80 bg-gradient-to-br from-white to-pink-50 shadow-md transition hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-200/60">
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 to-fuchsia-600 text-white shadow-lg shadow-pink-300/50">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-black uppercase text-pink-700">{idea.tag}</span>
                    </div>
                    <h3 className="text-xl font-black text-rose-900">{idea.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-rose-700">{idea.prompt}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card id="blindspots" className="rounded-[2rem] border-pink-200 bg-white/70 shadow-xl shadow-pink-200/40 backdrop-blur-xl lg:col-span-1">
            <CardContent className="p-7">
              <h2 className="text-center font-serif text-4xl italic text-pink-600">My Blind Spots</h2>
              <div className="mt-6 space-y-4">
                {blindSpots.map((spot) => {
                  const Icon = spot.icon;
                  return (
                    <div key={spot.title} className="rounded-3xl border border-pink-200 bg-pink-50/70 p-4">
                      <div className="mb-2 flex items-center gap-2 font-black text-pink-700">
                        <Icon className="h-5 w-5" />
                        {spot.title}
                      </div>
                      <p className="text-sm leading-6 text-rose-800">{spot.text}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 rounded-full bg-pink-500 px-4 py-3 text-center text-sm font-black text-white shadow-lg shadow-pink-300/60">
                Awareness = Power. Growth = Choice.
              </div>
            </CardContent>
          </Card>

          <Card id="rules" className="rounded-[2rem] border-pink-200 bg-white/70 shadow-xl shadow-pink-200/40 backdrop-blur-xl lg:col-span-1">
            <CardContent className="p-7">
              <h2 className="text-center font-serif text-4xl italic text-pink-600">My Action Plan</h2>
              <div className="mt-6 space-y-4">
                {rules.map((item, index) => (
                  <div key={item.rule} className="flex gap-4 rounded-3xl bg-white/80 p-4 ring-1 ring-pink-200">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-fuchsia-600 font-black text-white shadow-lg shadow-pink-300/60">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-black text-rose-900">{item.rule}</h3>
                      <p className="mt-1 text-sm leading-6 text-rose-700">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden rounded-[2rem] border-pink-200 bg-rose-950 text-white shadow-xl shadow-pink-200/40">
            <CardContent className="relative p-7">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,72,153,0.45),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(217,70,239,0.35),transparent_30%)]" />
              <div className="relative">
                <h2 className="font-serif text-4xl italic text-pink-200">My North Star</h2>
                <p className="mt-8 font-serif text-3xl italic leading-relaxed text-pink-100">
                  I want to be someone who creates opportunities for others, leads with heart and integrity, and leaves every place better than I found it.
                </p>
                <div className="mt-8 rounded-3xl border border-pink-300/40 bg-white/10 p-4 text-sm font-semibold text-pink-100">
                  Ambitious. Compassionate. Impactful. That is who I choose to be.
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="future" className="mt-8 rounded-[2rem] border border-pink-200 bg-white/70 p-7 shadow-xl shadow-pink-200/40 backdrop-blur-xl">
          <h2 className="text-center font-serif text-4xl italic text-pink-600">Future Self Reminders</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {reminders.map((reminder) => (
              <div key={reminder} className="rounded-3xl border border-pink-200 bg-gradient-to-br from-white to-pink-50 p-5 text-center shadow-md">
                <Crown className="mx-auto mb-3 h-7 w-7 text-pink-500" />
                <p className="text-sm font-semibold leading-6 text-rose-800">{reminder}</p>
                <Heart className="mx-auto mt-3 h-5 w-5 fill-pink-300 text-pink-400" />
              </div>
            ))}
          </div>
          <p className="mt-8 text-center font-serif text-3xl italic text-pink-600">
            Keep showing up. The world needs your influence.
          </p>
        </section>

        <section id="ai" className="mt-8 grid gap-6 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-[2rem] border-pink-200 bg-white/70 shadow-xl shadow-pink-200/40 backdrop-blur-xl">
            <CardContent className="p-7">
              <h2 className="font-serif text-4xl italic text-pink-600">AI Disclosure</h2>
              <p className="mt-5 leading-8 text-rose-800">
                I used AI to help brainstorm the website structure, organize sections, and assist with the technical coding and visual layout of the website. The final project reflects my personal interpretation, learning, and growth from Managerial Decision Making.
              </p>
            </CardContent>
          </Card>
          <Card className="rounded-[2rem] border-pink-200 bg-gradient-to-br from-pink-500 to-fuchsia-700 text-white shadow-xl shadow-pink-300/50">
            <CardContent className="flex h-full flex-col justify-center p-8 text-center">
              <Wand2 className="mx-auto mb-4 h-12 w-12" />
              <h2 className="font-serif text-4xl italic">Progress over perfection</h2>
              <p className="mt-4 text-lg font-semibold text-pink-50">Influence is learned. Influence is practiced. Influence is powerful.</p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "LLM Inference Optimization & AI Engineering",
  description:
    "Freelance LLM inference work: audits and tuning for self-hosted models, private deployment, RAG, agents, automation, and AI consulting. Fixed-scope projects by Jaydeep Raijada.",
  openGraph: {
    title: "LLM Inference Optimization & AI Engineering",
    description:
      "Audits and tuning for self-hosted LLMs, private deployment, RAG, agents, automation, and AI consulting. Fixed-scope projects.",
  },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-5">
      {children}
    </div>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border/70 pt-10">
      <SectionLabel>{label}</SectionLabel>
      {children}
    </section>
  );
}

function ExtLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground transition-colors ${className}`}
    >
      {children}
    </a>
  );
}

type Offering = {
  title: string;
  outcome: string;
  includes: string[];
};

const llmSystems: Offering[] = [
  {
    title: "Inference Audit & Tuning",
    outcome:
      "For teams already serving an open model that is too slow or too expensive. I benchmark it on your real traffic, find the bottleneck, tune it, and show you the numbers before and after.",
    includes: [
      "Baseline: latency, throughput, memory, cost per token",
      "Batching, prefix caching, quantization, speculative decoding",
      "Quality checks, so a speedup never hides worse answers",
      "Before/after report, with configs you can rerun",
    ],
  },
  {
    title: "Private LLM Deployment",
    outcome:
      "For teams whose data can't leave their systems. I set up an open model on your own GPUs or cloud account, behind an OpenAI-compatible API your apps can already talk to.",
    includes: [
      "Model and hardware sizing for your workload",
      "vLLM or SGLang, configured and load-tested",
      "OpenAI-compatible API, with streaming and tool calls",
      "Monitoring, documentation, and handoff",
    ],
  },
  {
    title: "Evals & Agent Harnesses",
    outcome:
      "For teams changing models or prompts on gut feel. I build a repeatable test harness around your task, so you can tell a real improvement from noise.",
    includes: [
      "Test set built from your real cases",
      "Checks in plain code wherever possible",
      "Tool-calling and multi-step agent tests",
      "Side-by-side comparison of models and settings",
    ],
  },
  {
    title: "Fine-Tuning Small Models",
    outcome:
      "For narrow tasks where a large model is overkill. I adapt a small open model to your task and measure it against what you use today.",
    includes: [
      "SFT, LoRA / QLoRA, continued pre-training",
      "DPO and GRPO, with reward design",
      "Benchmark against your current setup",
      "Deployable checkpoint and handoff",
    ],
  },
];

const aiEngineering: Offering[] = [
  {
    title: "RAG & Knowledge Systems",
    outcome:
      "Turn your documents, catalog, or knowledge base into accurate, grounded answers with citations, so you can trust the output.",
    includes: [
      "Retrieval pipeline over your data",
      "Grounded, cited responses",
      "Evaluation for accuracy & hallucination",
      "API or chat interface",
    ],
  },
  {
    title: "AI Agents & Automation",
    outcome:
      "Tool-using agents and workflow automation that take real work off your team. For businesses: WhatsApp & voice assistants that answer customers, capture leads, and book appointments 24/7.",
    includes: [
      "WhatsApp / voice assistants (multilingual)",
      "Lead capture, FAQs & booking automation",
      "Tool-using agents for internal workflows",
      "Setup + ongoing maintenance",
    ],
  },
  {
    title: "AI Consulting & Advisory",
    outcome:
      "A focused sprint to review an existing AI system or map where AI can actually help your business, ending in a concrete, prioritized roadmap you can act on.",
    includes: [
      "System / opportunity review",
      "Build, buy, or skip recommendations",
      "Prioritized roadmap + cost estimate",
      "1–2 week turnaround",
    ],
  },
];

const offerings = [...llmSystems, ...aiEngineering];

const mailto = (email: string) =>
  `mailto:${email}?subject=${encodeURIComponent("Project inquiry")}`;

const faqs: { q: string; a: string }[] = [
  {
    q: "What do you need from me for an audit?",
    a: "Your current serving setup, access to the hardware or a matching machine, and a sample of real requests. Anonymized or synthetic requests work if the originals are sensitive.",
  },
  {
    q: "What if there isn't much to gain?",
    a: "Then the report says so, with the measurements behind it. Sometimes the right answer is a different model, different hardware, or a hosted API.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes. I'm based in Mumbai (IST) and work with clients anywhere, mostly async with scheduled overlap for calls.",
  },
  {
    q: "Who owns the work?",
    a: "You do. Code, model weights, data, and documentation are all handed over at the end, and I'm happy to sign an NDA before we talk specifics.",
  },
  {
    q: "What size of project do you take on?",
    a: "Anything from a 1–2 week audit to a longer build. If a project needs more hands than mine, I'll say so up front.",
  },
  {
    q: "What should my first email include?",
    a: "What you're trying to do, what you already have (data, model, hardware), and your rough timeline. Two or three sentences is enough — I'll come back with questions or a call slot.",
  },
];

const process: { step: string; detail: string }[] = [
  { step: "Intro call", detail: "A free 20-minute call to understand the problem and whether I'm the right fit." },
  { step: "Fixed-scope proposal", detail: "Clear deliverables, timeline, and price. No open-ended hourly billing." },
  { step: "Measure & build", detail: "I do the work, with measurements you can see along the way." },
  { step: "Handoff & support", detail: "Deployed, documented, and maintained, with ongoing support where it makes sense." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "Jaydeep Raijada — LLM Inference & AI Engineering",
      url: `${DATA.url}/services`,
      email: DATA.contact.email,
      description:
        "LLM inference optimization, private model deployment, evals, fine-tuning, RAG, AI agents, automation, and consulting.",
      areaServed: "Worldwide",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressCountry: "IN",
      },
      founder: { "@type": "Person", name: DATA.name, url: DATA.url },
      makesOffer: offerings.map((o) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: o.title,
          description: o.outcome,
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
        {/* Header */}
        <header className="flex items-center justify-between mb-16">
          <Link
            href="/"
            className="text-sm font-medium tracking-tight text-foreground hover:text-foreground/70 transition-colors"
          >
            jaydeep raijada
          </Link>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              home
            </Link>
            <Link href="/blog" className="hover:text-foreground transition-colors">
              blog
            </Link>
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              github
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section className="mb-16">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight mb-4">
            Work with me
          </h1>
          <p className="text-[15px] leading-relaxed text-muted-foreground text-pretty">
            I make self-hosted LLMs faster and cheaper, and prove it on your
            workload. I also build RAG systems, agents, and automation, and
            advise teams on where AI is worth using.
          </p>
          <p className="text-[15px] text-foreground/85 mt-4">
            Currently taking on a few projects. Reach me at{" "}
            <ExtLink
              href={mailto(DATA.contact.email)}
              className="font-mono text-[14px]"
            >
              {DATA.contact.email}
            </ExtLink>
            .
          </p>
        </section>

        <div className="flex flex-col gap-14">
          {/* Offerings */}
          <Section label="LLM inference & models">
            <div className="flex flex-col gap-10">
              {llmSystems.map((o) => (
                <article key={o.title} className="flex flex-col gap-3">
                  <h3 className="text-[15px] font-medium text-foreground tracking-tight">
                    {o.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-foreground/75 text-pretty">
                    {o.outcome}
                  </p>
                  <ul className="flex flex-col gap-1 text-[14px] text-muted-foreground">
                    {o.includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-border select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Section>

          <Section label="AI engineering & consulting">
            <div className="flex flex-col gap-10">
              {aiEngineering.map((o) => (
                <article key={o.title} className="flex flex-col gap-3">
                  <h3 className="text-[15px] font-medium text-foreground tracking-tight">
                    {o.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-foreground/75 text-pretty">
                    {o.outcome}
                  </p>
                  <ul className="flex flex-col gap-1 text-[14px] text-muted-foreground">
                    {o.includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-border select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Section>

          {/* How it works */}
          <Section label="How it works">
            <ol className="flex flex-col gap-5">
              {process.map((p, i) => (
                <li key={p.step} className="flex gap-4">
                  <span className="text-xs tabular-nums text-muted-foreground pt-1 shrink-0">
                    0{i + 1}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[15px] font-medium text-foreground">
                      {p.step}
                    </span>
                    <span className="text-[15px] leading-relaxed text-foreground/75 text-pretty">
                      {p.detail}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          {/* Proof */}
          <Section label="Why me">
            <p className="text-[15px] leading-relaxed text-foreground/85 text-pretty">
              I know how serving engines work because I&apos;ve built one.{" "}
              <ExtLink href="https://github.com/jaydeepraijada/tinyserve">
                tinyserve
              </ExtLink>{" "}
              is a vLLM-style engine in one Python file, with a paged KV cache,
              prefix caching, and continuous batching. On 100 real prompts it
              finished in 5.7s, against 99.3s for Hugging Face generate with
              static batches.
            </p>
            <p className="text-[15px] leading-relaxed text-foreground/85 text-pretty mt-4">
              I also fix the frameworks other people run.{" "}
              <ExtLink href="https://github.com/whitecircle/halo/pull/389">
                My merged change to Halo
              </ExtLink>
              , an open-source LLM training framework, cut peak memory on the
              fullest GPU from 61.17 to 55.72 GiB with no loss in throughput, as
              measured by the maintainer on 8× B300.
            </p>
            <p className="text-[15px] leading-relaxed text-foreground/85 text-pretty mt-4">
              Before this, I built an LLM pipeline for customer feedback that ran
              in production at Lowe&apos;s. When something doesn&apos;t work, I
              report that too.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mt-4">
              <Link
                href="/"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground"
              >
                Selected work
                <ArrowUpRight className="size-3" aria-hidden />
              </Link>
              <ExtLink
                href={DATA.contact.social.GitHub.url}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
              >
                GitHub
                <ArrowUpRight className="size-3" aria-hidden />
              </ExtLink>
              <ExtLink
                href={DATA.contact.social.HuggingFace.url}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
              >
                Hugging Face
                <ArrowUpRight className="size-3" aria-hidden />
              </ExtLink>
            </div>
          </Section>

          {/* FAQ */}
          <Section label="Common questions">
            <dl className="flex flex-col gap-5">
              {faqs.map((f) => (
                <div key={f.q} className="flex flex-col gap-0.5">
                  <dt className="text-[15px] font-medium text-foreground">
                    {f.q}
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-foreground/75 text-pretty">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          {/* Contact */}
          <Section label="Get started">
            <p className="text-[15px] leading-relaxed text-foreground/85 text-pretty">
              Tell me what you&apos;re trying to build or fix. I&apos;ll tell
              you honestly whether I can help and how I&apos;d approach it.
              Email{" "}
              <ExtLink href={mailto(DATA.contact.email)}>
                {DATA.contact.email}
              </ExtLink>{" "}
              or reach me on{" "}
              <ExtLink href={DATA.contact.social.X.url}>X</ExtLink> and{" "}
              <ExtLink href={DATA.contact.social.LinkedIn.url}>
                LinkedIn
              </ExtLink>
              .
            </p>
          </Section>
        </div>

        <footer className="mt-20 pt-8 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Jaydeep Raijada</span>
          <span>{DATA.location}</span>
        </footer>
      </div>
    </div>
  );
}

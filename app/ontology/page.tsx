import { Metadata } from 'next'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Ontology — OpenThought',
  description:
    'OpenThought Ontology: connecting Conceptual Foundations, Cognitive Intelligence, and Reinforcement & Behavioural Learning.',
}

const ontologyPillars = [
  {
    number: '01',
    label: '01 — CONCEPTUAL FOUNDATIONS',
    subtitle: 'Learning · Understanding · Philosophy · Ontology',
    description:
      'Foundational inquiry into the philosophy of intelligence and knowledge, Ontology, epistemology, and what distinguishes structured understanding from surface pattern matching.',
    href: '#ontology-framework',
    linkLabel: 'Explore Ontology',
  },
  {
    number: '02',
    label: '02 — COGNITIVE INTELLIGENCE',
    subtitle: 'Cognition · Representation · Reasoning · Adaptation',
    description:
      'Cognitive architectures, cognitive computing, memory and representation, contextual reasoning, human-AI interaction, and adaptive intelligent systems.',
    href: '/research',
    linkLabel: 'Explore Research Areas',
  },
  {
    number: '03',
    label: '03 — REINFORCEMENT LEARNING & BEHAVIOURAL LEARNING',
    subtitle: 'Mathematics · Decision Theory · Adaptive Behaviour · Learning Dynamics',
    description:
      'Mathematical foundations of reinforcement learning, adaptive control and decision-making, graph-based reinforcement learning, distributional robustness, and nature-inspired learning systems.',
    href: '/models#experimental-investigations',
    linkLabel: 'View Experimental Models',
  },
]

const ontologicalAxes = [
  {
    title: 'Objectives, Preferences & Intentions',
    detail:
      'Distinguishing structured objectives from comparative preferences, agentic intentions, linguistic instructions, and local environmental outcomes.',
  },
  {
    title: 'Knowledge & Structural Representation',
    detail:
      'Investigating how entities, relations, syntax trees, and connectome-constrained graphs preserve meaning without collapsing into unstructured token statistics.',
  },
  {
    title: 'Behavioural Adaptation & Invariants',
    detail:
      'Examining how adaptive agents maintain safety boundaries, normative constraints, and behavioural retention under environmental distribution shifts.',
  },
]

export default function OntologyPage() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white pt-24 min-h-screen">
        {/* Hero */}
        <section className="py-28 px-8 md:px-16 lg:px-24 border-b border-gray-900">
          <div className="max-w-[1600px] mx-auto space-y-8">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-gray-400 uppercase">
              <span>Foundational Architecture</span>
              <span>/</span>
              <span>OpenThought</span>
            </div>
            <h1 className="text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] leading-[0.92] font-light tracking-tight">
              Ontology
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 max-w-4xl font-light leading-relaxed">
              Investigating the conceptual, cognitive, and mathematical structures through which
              intelligent systems represent knowledge, form objectives, and adapt behaviour.
            </p>
          </div>
        </section>

        {/* Three Prominent Research Sections */}
        <section className="py-24 px-8 md:px-16 lg:px-24 border-b border-gray-900 bg-gray-950/20">
          <div className="max-w-[1600px] mx-auto space-y-12">
            <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
              Three Interconnected Areas
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {ontologyPillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="p-8 border border-gray-900 bg-black flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="text-xs font-mono uppercase tracking-widest text-gray-400">
                      {pillar.label}
                    </div>
                    <div className="text-sm font-mono text-white tracking-wide">
                      {pillar.subtitle}
                    </div>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-900">
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-gray-300 hover:text-white transition-colors"
                    >
                      <span>{pillar.linkLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ontology & Structural Inquiry */}
        <section id="ontology-framework" className="py-24 px-8 md:px-16 lg:px-24 border-b border-gray-900">
          <div className="max-w-[1600px] mx-auto space-y-14">
            <div className="max-w-4xl space-y-4">
              <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
                Ontology · Structural Framework
              </div>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
                Representation, Understanding &amp; Behaviour
              </h2>
              <p className="text-base md:text-lg text-gray-400 font-light leading-relaxed">
                Ontology examines what objectives and representations are, how they acquire meaning,
                and why intelligent behaviour cannot be reduced solely to scalar reward optimization
                or surface pattern matching.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ontologicalAxes.map((axis) => (
                <div
                  key={axis.title}
                  className="p-8 border border-gray-900 bg-gray-950/30 space-y-3"
                >
                  <h3 className="text-xl font-light text-white tracking-tight">
                    {axis.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {axis.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 md:p-8 border border-gray-900 bg-black text-xs font-mono text-gray-400 max-w-4xl space-y-3">
              <span className="text-white uppercase tracking-wider text-[11px] block">
                Epistemic Positioning
              </span>
              <p className="font-sans text-gray-300 leading-relaxed text-sm">
                These research directions represent evolving philosophical investigations, candidate
                theoretical formulations, and computational hypotheses. They are not presented as
                finalized scientific theories or universally established principles.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

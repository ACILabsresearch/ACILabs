import { Metadata } from 'next'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Research — ACI Labs',
  description: 'ACI Labs research spans Artificial Cognitive Intelligence, Adaptive Learning & ML, Philosophy of Intelligence, Cognitive Science, Objective Ontology & Mathematics, and AI Safety & Behavioral Analysis.',
}

const researchAreas = [
  {
    id: 'aci',
    number: '01',
    title: 'Artificial Cognitive Intelligence',
    description: 'Advancing cognitive computing, cognitive architectures, and structured reasoning systems through rigorous theoretical foundations and practical implementations.',
    focus: ['Cognitive Architectures', 'Structured Reasoning', 'Cognitive Computing'],
  },
  {
    id: 'ml',
    number: '02',
    title: 'Adaptive Learning & ML',
    description: 'Mathematical learning theory, reinforcement learning, agentic systems, representation learning, and generalization under distributional shifts.',
    focus: ['Reinforcement Learning', 'Agentic Systems', 'Generalization'],
  },
  {
    id: 'philosophy',
    number: '03',
    title: 'Philosophy of Intelligence',
    description: 'Epistemology, ontology, philosophy of mind, human-AI interaction, and ethical objective design for cognitive computational systems.',
    focus: ['Ontology', 'Epistemology', 'Human-AI Interaction'],
  },
  {
    id: 'cognitive',
    number: '04',
    title: 'Cognitive Science',
    description: 'Investigating cognitive intelligence—perception, memory, intentionality, and decision-making—through computational modeling and cognitive architectures.',
    focus: ['Cognitive Intelligence', 'Cognitive Architectures', 'Computational Modeling'],
  },
  {
    id: 'mathematics',
    number: '05',
    title: 'Objective Ontology & Mathematics',
    description: 'Pure and applied mathematics for intelligent systems—category theory, topology, order theory, and algebraic structures.',
    focus: ['Category Theory', 'Information Theory', 'Topology'],
  },
  {
    id: 'behavioral',
    number: '06',
    title: 'AI Safety & Behavioral Analysis',
    description: 'Studying ethical objective design, alignment invariants, adaptive decision-making, behavioural learning dynamics, and diagnostic agent evaluation.',
    focus: ['AI Safety & Alignment', 'Behavioural Learning', 'Diagnostic Benchmarks'],
  },
]

export default function ResearchPage() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white pt-24">
        {/* Hero */}
        <section className="py-32 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1800px] mx-auto space-y-8">
            <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
              Foundations of Research
            </div>
            <h1 className="text-[4rem] md:text-[6rem] lg:text-[8rem] leading-[0.9] font-light tracking-tight">
              Research
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl font-light leading-relaxed">
              An inquiry into the fundamental questions, underlying structures, and unexplored possibilities that
              shape our understanding of the world.
            </p>
            <p className="text-base text-gray-400 max-w-3xl font-light leading-relaxed">
              &ldquo;ACI Labs (Artificial Cognitive Intelligence Laboratory) investigates ideas at
              their foundations. We question assumptions, explore unfamiliar connections, develop
              conceptual frameworks, and pursue deeper understanding through theoretical inquiry,
              mathematical reasoning, computational investigation, and interdisciplinary research.&rdquo;
            </p>
          </div>
        </section>

        {/* Research Areas - Modular Editorial Layout */}
        <section className="pb-32 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1800px] mx-auto space-y-32">
            {researchAreas.map((area) => (
              <article
                key={area.id}
                className="border-t border-gray-900 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12"
              >
                {/* Number */}
                <div className="lg:col-span-2">
                  <div className="text-6xl md:text-7xl font-light text-gray-400 sticky top-32">
                    {area.number}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-6 space-y-6">
                  <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                    {area.title}
                  </h2>
                  <p className="text-lg text-gray-400 font-light leading-relaxed">
                    {area.description}
                  </p>
                </div>

                {/* Focus Areas */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="text-xs tracking-wider text-gray-400 uppercase">
                    Key Focus
                  </div>
                  {area.focus.map((item, i) => (
                    <div
                      key={i}
                      className="text-sm font-light text-gray-500 border-l border-gray-800 pl-4"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Featured Research Framework Callout */}
        <section className="py-24 px-8 md:px-16 lg:px-24 border-t border-gray-900 bg-gray-950/40">
          <div className="max-w-[1800px] mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
                Featured Research Framework
              </div>
              <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">
                Ontology
              </h2>
              <p className="text-gray-400 text-base font-light leading-relaxed">
                An ongoing foundational inquiry across Conceptual Foundations, Cognitive Intelligence,
                and Reinforcement &amp; Behavioural Learning—examining how knowledge, representations,
                and objectives shape intelligent behaviour.
              </p>
            </div>
            <div>
              <Link
                href="/ontology"
                className="inline-block px-8 py-4 border border-white/20 hover:border-white text-xs font-mono uppercase tracking-wider text-white transition-colors"
              >
                Explore Ontology →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-900">
          <div className="max-w-[1800px] mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-8">
              Interested in Collaboration?
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-8">
              <Link
                href="https://github.com/openthoughtresearchofficial"
                className="inline-block text-sm font-light tracking-wider text-gray-400 hover:text-white transition-colors border-b border-gray-800 hover:border-white"
              >
                View on GitHub →
              </Link>
              <Link
                href="/connect"
                className="inline-block text-sm font-light tracking-wider text-gray-400 hover:text-white transition-colors border-b border-gray-800 hover:border-white"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

import { Metadata } from 'next'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Vision — ACI Labs',
  description:
    'ACI Labs (Artificial Cognitive Intelligence Laboratory) vision across Artificial Cognitive Intelligence, AI Philosophy, Ontology, Cognitive Science, and Behavioral Reinforcement Learning.',
}

const visionPillars = [
  {
    title: 'AI Philosophy, Research & Art',
    description:
      'Exploring the intersection of philosophical inquiry, foundational research, and artistic expression—examining epistemology, intentionality, aesthetic representation, and how human creativity informs Artificial Cognitive Intelligence.',
  },
  {
    title: 'Ontology',
    description:
      'Investigating how entities, relationships, knowledge, and objectives are structured and preserved across intelligent systems.',
  },
  {
    title: 'Cognitive Science',
    description:
      'Studying human and biological cognition—perception, memory, attention, and cognitive architectures—to ground computational intelligence.',
  },
  {
    title: 'Behavioral Reinforcement',
    description:
      'Developing mathematical foundations for adaptive decision-making, connectome-constrained learning, and behavioural retention under distribution shifts.',
  },
]

export default function VisionPage() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white pt-24">
        {/* Large Typography Statement */}
        <section className="min-h-screen flex items-center py-32 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1600px] mx-auto w-full">
            <h1 className="text-[3rem] md:text-[5rem] lg:text-[7rem] xl:text-[9rem] leading-[0.95] font-light tracking-tight">
              A World
              <br />
              Where
              <br />
              Knowledge
              <br />
              Is Shared
            </h1>
          </div>
        </section>

        {/* Vision Statement */}
        <section className="py-32 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <div className="text-xs tracking-wider text-gray-400 uppercase sticky top-32">
                  Vision
                </div>
              </div>
              <div className="lg:col-span-8 space-y-12">
                <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-300">
                  ACI Labs (Artificial Cognitive Intelligence Laboratory) envisions a rigorous
                  synthesis of Artificial Cognitive Intelligence, AI Philosophy, Ontology, Cognitive
                  Science, and Behavioral Reinforcement Learning—where intelligence is understood at
                  its foundations rather than merely scaled.
                </p>
                <p className="text-lg font-light leading-relaxed text-gray-400">
                  By connecting philosophical inquiry, ontological structure, cognitive architectures,
                  and mathematical learning dynamics, we aim to understand how systems represent
                  knowledge, form objectives, and adapt responsibly.
                </p>
                <p className="text-base font-light text-gray-400 leading-relaxed border-l border-gray-800 pl-6 italic">
                  &ldquo;Before a system can adapt or optimize an objective, we must understand what
                  representation, cognition, and purposeful behaviour mean.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Domains */}
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-900">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <div className="text-xs tracking-wider text-gray-400 uppercase sticky top-32">
                  Focus Dimensions
                </div>
              </div>
              <div className="lg:col-span-8 space-y-14">
                {visionPillars.map((pillar) => (
                  <div key={pillar.title} className="space-y-3 border-l border-gray-800 pl-8">
                    <h3 className="text-2xl md:text-3xl font-light tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm md:text-base font-light text-gray-400 leading-relaxed max-w-2xl">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Future */}
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-900">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <div className="text-xs tracking-wider text-gray-400 uppercase sticky top-32">
                  The Future
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="text-xl font-light leading-relaxed text-gray-400">
                  As cognitive and behavioural learning systems grow more capable, our commitment
                  remains clear: grounding computational intelligence in philosophical rigor,
                  ontological clarity, human cognition, and responsible behaviour.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

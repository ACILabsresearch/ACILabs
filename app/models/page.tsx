import { Metadata } from 'next'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { RealtimeProjects, Project } from '@/components/sections/realtime-projects'

export const metadata: Metadata = {
  title: 'Models — OpenThought',
  description:
    'Research models and experimental investigations at OpenThought, including MathTok, FLYBRAIN-X, COG-Bench, Mathematics of Ethics, and Transformer TEM.',
}

const initialProjects: Project[] = [
  {
    id: 'mathtok',
    number: '01',
    category: 'Active Experiments',
    status: 'Active Experiment',
    title: 'MathTok: Specialized Mathematical Tokenization & Structural Representation',
    url: 'https://github.com/openthoughtresearchofficial/MathTok',
    huggingface_url: 'https://huggingface.co/SurweeshSP/mathtok',
    description:
      'Investigating canonical mathematical representations using syntax-aware parsing, abstract syntax trees (AST), and structured mathematical intermediate representations without textual fragmentation.',
    focus: [
      'Native Mathematical Syntax Tokenization',
      'Abstract Syntax Tree (AST) Embeddings',
      'Symbolic & Algebraic Decomposition',
      'Canonical Mathematical Intermediate Representations',
      'Formal Verification Loop Integration',
    ],
    research_question:
      'How can neural language models overcome token fragmentation in mathematical expressions through structured, syntax-aware symbolic representations?',
    conceptual_motivation:
      'Standard subword tokenizers (e.g. BPE, WordPiece) arbitrarily fragment numbers, operators, and mathematical variables, degrading arithmetic precision and severing semantic dependencies in formal mathematical proofs.',
    methodological_direction:
      'Constructing a syntax-aware tokenization pipeline combining formal grammars for mathematical expressions with structured intermediate representations and continuous embeddings.',
    open_problems:
      'Differentiable alignment between continuous token latent spaces and discrete proof-step syntax trees across interactive theorem provers (Lean 4, Isabelle).',
  },
  {
    id: 'flybrain-x',
    number: '02',
    category: 'Active Experiments',
    status: 'Active Experiment',
    title: 'FLYBRAIN-X: Fruit Fly Connectome-Constrained Adaptive Reinforcement Learning',
    url: 'https://github.com/SurweeshSP/fruitfly',
    description:
      'Fruit Fly Connectome-Constrained Adaptive Reinforcement Learning Under Environmental Distribution Shifts—exploring graph-based connectome representations, active sensing, and behavioural retention.',
    focus: [
      'Graph-Based Connectome Representations',
      'Adaptive Reinforcement Learning',
      'Active Sensing & Environmental Distribution Shifts',
      'Behavioural Retention & Nature-Inspired Learning',
    ],
    research_question:
      'How can connectome-constrained graph architectures maintain behavioural retention and adaptive control under environmental distribution shifts?',
    conceptual_motivation:
      'Compact biological nervous systems such as Drosophila exhibit structured sensorimotor circuits that support rapid adaptation without massive parameter redundancy.',
    methodological_direction:
      'Modeling connectome-constrained reinforcement learning agents with graph-based neural topology and evaluating behavioural retention across shifted environments.',
    open_problems:
      'Characterizing how structural circuit constraints trade off sample efficiency, plasticity, and robustness under non-stationary environmental perturbations.',
  },
  {
    id: 'cog-bench',
    number: '03',
    category: 'Completed Experiments',
    status: 'Completed Experiment',
    title: 'COG-Bench: Diagnostic Benchmark for Compositional Generalization',
    huggingface_url: 'https://huggingface.co/spaces/SurweeshSP/cog-bench',
    description:
      'A diagnostic benchmark for compositional generalization and intermediate-state reliability in language models—three-seed reproduction and evaluation of an existing chain-of-thought generalization study, conducted within NeurIPS ML Reproduction / Hugging Face and Modal experimentation.',
    focus: [
      'Compositional Generalization Diagnostics',
      'Intermediate-State & Chain-of-Thought Reliability',
      'Three-Seed Reproducibility Evaluation',
      'Modal Cloud Experimentation & Qualified Conclusions',
    ],
    research_question:
      'To what extent do intermediate chain-of-thought states reflect reliable compositional generalization across random seeds and controlled diagnostic evaluations?',
    conceptual_motivation:
      'Evaluating reasoning claims in language models requires careful multi-seed reproduction and inspection of intermediate-state reliability rather than single-run headline accuracy.',
    methodological_direction:
      'Three-seed reproduction and diagnostic evaluation of an existing chain-of-thought generalization study using Hugging Face workflows and Modal compute, emphasizing experimental reproducibility and qualified conclusions.',
    open_problems:
      'Separating genuine compositional structure from brittle surface heuristics across unseen reasoning depths.',
  },
  {
    id: 'math-ethics',
    number: '04',
    category: 'Proposed Frameworks',
    status: 'Proposed Framework',
    title: 'Mathematics of Ethics',
    description:
      'Formulating mathematical foundations, axiomatic frameworks, and algebraic geometries for normative ethics, value alignment, deontological constraint manifolds, and multi-agent ethical arbitration.',
    focus: [
      'Axiomatic Ethical Formulations',
      'Deontological Constraint Manifolds',
      'Incommensurable Value Geometries',
      'Formal Social Welfare & Arbitration Functors',
    ],
    research_question:
      'How can ethical principles and deontological constraints be formulated as rigorous mathematical structures without reducing normative desiderata to utilitarian scalar sums?',
    conceptual_motivation:
      'Standard alignment frameworks reduce complex ethical commitments to scalar rewards, obscuring lexicographic moral prohibitions and creating severe vulnerabilities to specification gaming.',
    methodological_direction:
      'Developing category-theoretic and poset-based models of ethical constraints, preserving non-negotiable boundaries through topological barrier invariants.',
    open_problems:
      'Resolving incommensurable ethical dilemmas across resource-bounded multi-agent environments with non-stationary dynamics.',
  },
  {
    id: 'transformer-tem',
    number: '05',
    category: 'Future Perspectives',
    status: 'Future Perspective',
    title: 'Transformer TEM',
    description:
      'Investigating temporal event modeling, topological state memory, and recurrent relational inductive biases within transformer architectures for long-horizon structured reasoning.',
    focus: [
      'Temporal Event Modeling (TEM)',
      'Topological State Memory & Recurrence',
      'Long-Horizon Relational Abstractions',
      'Structured Latent Transition Dynamics',
    ],
    research_question:
      'How can transformer attention mechanisms incorporate persistent topological and temporal state dynamics to maintain coherent reasoning across extended horizons?',
    conceptual_motivation:
      'Standard transformers exhibit attention dilution and state drift over extended sequences; integrating structured temporal-relational memory inductive biases provides stable causal grounding.',
    methodological_direction:
      'Synthesizing transformer self-attention with temporal-state transition operators and continuous latent memory manifolds.',
    open_problems:
      'Maintaining linear computational complexity during continuous temporal update steps across open-ended context sequences.',
  },
]

const engagements = [
  {
    title: 'NeurIPS ML Reproduction / Hugging Face',
    role: 'Reproducibility & Experimental Evaluation',
    detail:
      'Reproducibility-focused machine learning research and diagnostic COG-Bench experimental work across Hugging Face and Modal.',
    href: 'https://huggingface.co/spaces/SurweeshSP/cog-bench',
    linkLabel: 'View COG-Bench Space',
  },
]

export default function ModelsPage() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white pt-24">
        {/* Hero */}
        <section className="py-28 px-8 md:px-16 lg:px-24 border-b border-gray-900">
          <div className="max-w-[1800px] mx-auto space-y-8">
            <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
              OpenThought · Research Architecture
            </div>
            <h1 className="text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] leading-[0.94] font-light tracking-tight max-w-5xl">
              Investigating the Foundations of Intelligence
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 max-w-4xl font-light leading-relaxed">
              OpenThought investigates the fundamental principles of learning, understanding,
              cognition, and adaptive behaviour. Our work connects philosophical inquiry, cognitive
              intelligence, mathematical foundations, and computational experimentation to develop a
              deeper understanding of intelligent systems.
            </p>
          </div>
        </section>

        {/* Research Models & Experimental Investigations */}
        <section id="experimental-investigations" className="py-24 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1800px] mx-auto space-y-12 mb-12">
            <div className="space-y-4 max-w-4xl">
              <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
                Models, Frameworks &amp; Benchmarks
              </div>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
                Research Models &amp; Experimental Investigations
              </h2>
              <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed">
                Distinguishing foundational research, proposed frameworks, active experiments,
                completed reproducibility experiments, and future perspectives.
              </p>
            </div>
          </div>

          <RealtimeProjects initialProjects={initialProjects} />
        </section>

        {/* Research Engagement & Contributions */}
        <section className="py-24 px-8 md:px-16 lg:px-24 border-t border-gray-900 bg-gray-950/20">
          <div className="max-w-[1800px] mx-auto space-y-12">
            <div className="space-y-3">
              <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
                Verified Participation &amp; Reproducibility
              </div>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white">
                Research Engagement &amp; Contributions
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 max-w-3xl">
              {engagements.map((item) => (
                <div
                  key={item.title}
                  className="p-8 border border-gray-900 bg-black space-y-4"
                >
                  <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
                    {item.role}
                  </div>
                  <h3 className="text-2xl font-light text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {item.detail}
                  </p>
                  {item.href && (
                    <div className="pt-2">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-mono text-white hover:text-black hover:bg-white transition-all border border-gray-700 px-3.5 py-1.5"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ontology & Leadership Cross-Links */}
        <section className="py-24 px-8 md:px-16 lg:px-24 border-t border-gray-900">
          <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-2">
              <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
                Foundations &amp; Leadership
              </div>
              <p className="text-sm md:text-base text-gray-400 font-light">
                Explore the three foundational pillars under Ontology or connect with Research Lead SURWEESH SP on About.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/ontology"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-800 text-xs font-mono text-gray-300 hover:text-white hover:border-white transition-colors"
              >
                <span>Explore Ontology</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-800 text-xs font-mono text-gray-300 hover:text-white hover:border-white transition-colors"
              >
                <span>About &amp; Leadership</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

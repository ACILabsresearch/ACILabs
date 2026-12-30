import { Metadata } from 'next'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import { ConnectForm } from '@/components/sections/connect-form'

export const metadata: Metadata = {
  title: 'Connect — ACI Labs',
  description:
    'Connect and collaborate with ACI Labs across AI, Research, Philosophy, Literature, Cognitive Science, and Mathematics.',
}

export default function ConnectPage() {
  return (
    <>
      <Navigation />
      <main className="bg-black text-white pt-24 min-h-screen">
        {/* Hero */}
        <section className="py-24 px-8 md:px-16 lg:px-24 border-b border-gray-900">
          <div className="max-w-[1400px] mx-auto space-y-6">
            <div className="text-xs font-mono tracking-widest text-gray-400 uppercase">
              ACI Labs · Collaboration &amp; Inquiry
            </div>
            <h1 className="text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] leading-[0.92] font-light tracking-tight">
              Connect
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl font-light leading-relaxed">
              ACI Labs is opening a small founding group for open AI research. We&apos;re starting
              with a focused project on how open-weight AI models&apos; behavior changes under
              different prompt framing.
            </p>
            <p className="text-sm md:text-base text-gray-400 max-w-3xl font-light leading-relaxed">
              You don&apos;t need prior publications to contribute: we need help with literature
              review, experiment design, evaluation, coding, and clear documentation.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="py-20 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1400px] mx-auto">
            <ConnectForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

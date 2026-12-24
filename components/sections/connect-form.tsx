'use client'

import { useState, useRef, useEffect, FormEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react'

const SPECIALIZATIONS = [
  'AI',
  'Research',
  'Philosophy',
  'Mathematics',
  'Cognitive Science',
  'Art',
  'Literature',
  'Other',
] as const

type SpecializationOption = (typeof SPECIALIZATIONS)[number]

type IntentMode = 'Join Research' | 'Ideate & Explore'

type ChatStep =
  | 'intent'
  | 'followup'
  | 'specialization'
  | 'other_specialization'
  | 'name'
  | 'email'
  | 'links'
  | 'note'
  | 'queries'
  | 'complete'

interface ChatMessage {
  id: string
  sender: 'bot' | 'user'
  text: string
}

const FOLLOWUP_CONFIG: Record<
  IntentMode,
  { prompt: string; options: string[] }
> = {
  'Join Research': {
    prompt:
      'What mode of inquiry draws you most to ACI Labs—theoretical framing, mathematical formalization, or experimental implementation?',
    options: [
      'Theoretical Framing',
      'Mathematical Formalization',
      'Experimental Implementation',
      'Interdisciplinary Synthesis',
    ],
  },
  'Ideate & Explore': {
    prompt:
      'What kind of question or open idea are you hoping to ideate on with us?',
    options: [
      'Cognitive Architectures',
      'Philosophy of Intelligence',
      'Art & Literature × AI',
      'Emergent / Open Question',
    ],
  },
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'bot',
    text: 'Welcome to ACI Labs. Let’s walk through a short conversational intake about your profile and how you’d like to collaborate.',
  },
  {
    id: 'welcome-2',
    sender: 'bot',
    text: 'Are you looking to join ongoing research or ideate new directions?',
  },
]

export function ConnectForm() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [step, setStep] = useState<ChatStep>('intent')

  const [intent, setIntent] = useState<IntentMode | ''>('')
  const [followupAnswer, setFollowupAnswer] = useState('')
  const [specialization, setSpecialization] = useState<SpecializationOption>('AI')
  const [otherSpecialization, setOtherSpecialization] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [cvUrl, setCvUrl] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [interestNote, setInterestNote] = useState('')
  const [queries, setQueries] = useState('')

  const [inputValue, setInputValue] = useState('')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, step])

  const resolvedSpecialization =
    specialization === 'Other' && otherSpecialization.trim()
      ? `Other: ${otherSpecialization.trim()}`
      : specialization

  const appendTurn = (userText: string, botText: string, nextStep: ChatStep) => {
    setErrorMsg(null)
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}-${Math.random()}`, sender: 'user', text: userText },
      { id: `b-${Date.now()}-${Math.random()}`, sender: 'bot', text: botText },
    ])
    setStep(nextStep)
  }

  const handleIntentSelect = (selected: IntentMode) => {
    setIntent(selected)
    appendTurn(selected, FOLLOWUP_CONFIG[selected].prompt, 'followup')
  }

  const handleFollowupSelect = (choice: string) => {
    setFollowupAnswer(choice)
    setInputValue('')
    appendTurn(
      choice,
      'Which specialization best represents your primary background?',
      'specialization'
    )
  }

  const handleSpecializationSelect = (spec: SpecializationOption) => {
    setSpecialization(spec)
    if (spec === 'Other') {
      appendTurn(spec, 'Please specify your specialization.', 'other_specialization')
    } else {
      appendTurn(spec, 'What is your full name?', 'name')
    }
  }

  const handleTextStepSubmit = (e: FormEvent) => {
    e.preventDefault()
    const val = inputValue.trim()
    if (!val) return

    if (step === 'followup') {
      setFollowupAnswer(val)
      setInputValue('')
      appendTurn(
        val,
        'Which specialization best represents your primary background?',
        'specialization'
      )
      return
    }

    if (step === 'other_specialization') {
      setOtherSpecialization(val)
      setInputValue('')
      appendTurn(val, 'What is your full name?', 'name')
      return
    }

    if (step === 'name') {
      setName(val)
      setInputValue('')
      appendTurn(val, `Thanks, ${val}. What mail ID should we reach you at?`, 'email')
      return
    }

    if (step === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setErrorMsg('Please enter a valid email address.')
        return
      }
      setEmail(val)
      setInputValue('')
      appendTurn(
        val,
        'Optionally, share your CV / portfolio link and GitHub profile (or skip to continue).',
        'links'
      )
    }
  }

  const handleLinksSubmit = (skip = false) => {
    const summaryParts: string[] = []
    if (!skip && cvUrl.trim()) summaryParts.push(`CV: ${cvUrl.trim()}`)
    if (!skip && githubUrl.trim()) summaryParts.push(`GitHub: ${githubUrl.trim()}`)

    const userText =
      summaryParts.length > 0 ? summaryParts.join(' · ') : 'Skipped profile links'

    if (skip) {
      setCvUrl('')
      setGithubUrl('')
    }

    appendTurn(
      userText,
      `Finally, in a short note—what question, project angle, or idea in ${resolvedSpecialization} motivates your interest right now?`,
      'note'
    )
  }

  const handleNoteSubmit = (e: FormEvent) => {
    e.preventDefault()
    const note = interestNote.trim()
    if (!note) {
      setErrorMsg('Please share a short note before continuing.')
      return
    }

    appendTurn(
      note,
      'Do you have any specific questions or queries you’d like us to address or notify you about?',
      'queries'
    )
  }

  const handleFinalSubmit = async (skipQueries = false) => {
    const queryText = skipQueries ? '' : queries.trim()
    if (skipQueries) {
      setQueries('')
    }

    setErrorMsg(null)
    setSubmitting(true)

    const combinedNote = [
      `[Mode: ${intent} | Focus: ${followupAnswer}]`,
      interestNote.trim(),
      queryText ? `Queries / Notifications: ${queryText}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
        await supabase.from('collaborations').insert([
          {
            name: name.trim(),
            email: email.trim(),
            cv_url: cvUrl.trim() || null,
            github_url: githubUrl.trim() || null,
            domain: resolvedSpecialization,
            interest_note: combinedNote,
          },
        ])
      }
    } catch {
      // Gracefully fall back to confirmation + email link if table is not configured
    } finally {
      setSubmitting(false)
      appendTurn(
        queryText || 'No additional queries.',
        'Thank you for connecting with ACI Labs. Your profile and inquiry are ready—you will be notified with updates, and you can also send a direct copy via email below.',
        'complete'
      )
    }
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[ACI Labs Connect] ${intent || 'Inquiry'} · ${resolvedSpecialization} — ${name.trim()}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Mail ID: ${email.trim()}`,
        `Engagement Mode: ${intent}`,
        `Focus / Project: ${followupAnswer}`,
        `Specialization: ${resolvedSpecialization}`,
        `CV: ${cvUrl.trim() || 'Not provided'}`,
        `GitHub: ${githubUrl.trim() || 'Not provided'}`,
        '',
        'Short Note of Interest:',
        interestNote.trim(),
        ...(queries.trim() ? ['', 'Queries / Notification Requests:', queries.trim()] : []),
      ].join('\n')
    )
    return `mailto:reach.acilabs.research@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <div className="border border-gray-900 bg-gray-950/30 max-w-3xl flex flex-col">
      {/* Header Bar */}
      <div className="px-6 py-4 border-b border-gray-900 flex items-center">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-white" />
          <span className="text-xs font-mono uppercase tracking-widest text-gray-300">
            ACI Labs
          </span>
        </div>
      </div>

      {/* Conversation Transcript */}
      <div className="p-6 md:p-8 space-y-5 max-h-[520px] overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-white text-black font-normal'
                  : 'border border-gray-800 bg-black text-gray-200 font-light'
              }`}
            >
              <div className="text-[10px] font-mono uppercase tracking-wider mb-1 opacity-60">
                {msg.sender === 'user' ? 'You' : 'ACI Labs'}
              </div>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Interactive Response Area */}
      <div className="p-6 md:p-8 border-t border-gray-900 bg-black/70 space-y-4">
        {step === 'intent' && (
          <div className="flex flex-wrap gap-2.5">
            {(['Join Research', 'Ideate & Explore'] as IntentMode[]).map(
              (option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleIntentSelect(option)}
                  className="px-4 py-2.5 border border-gray-700 bg-black text-xs font-mono text-gray-200 hover:bg-white hover:text-black hover:border-white transition-colors"
                >
                  {option}
                </button>
              )
            )}
          </div>
        )}

        {step === 'followup' && intent && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {FOLLOWUP_CONFIG[intent].options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleFollowupSelect(opt)}
                  className="px-3.5 py-2 border border-gray-800 bg-black text-xs font-mono text-gray-300 hover:bg-white hover:text-black hover:border-white transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
            <form onSubmit={handleTextStepSubmit} className="flex gap-2">
              <Input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Or type your own focus / project..."
                className="rounded-none border-gray-800 bg-black text-white placeholder:text-gray-600 focus-visible:ring-white/30"
              />
              <Button
                type="submit"
                className="rounded-none bg-white text-black hover:bg-gray-200 px-5"
                aria-label="Send response"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        )}

        {step === 'specialization' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SPECIALIZATIONS.map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => handleSpecializationSelect(spec)}
                className="px-3.5 py-2.5 border border-gray-800 bg-black text-xs font-mono text-gray-300 hover:bg-white hover:text-black hover:border-white transition-colors text-left"
              >
                {spec}
              </button>
            ))}
          </div>
        )}

        {(step === 'other_specialization' || step === 'name' || step === 'email') && (
          <form onSubmit={handleTextStepSubmit} className="space-y-3">
            <div className="flex gap-2">
              <Input
                type={step === 'email' ? 'email' : 'text'}
                required
                autoFocus
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  step === 'other_specialization'
                    ? 'Specify your specialization...'
                    : step === 'name'
                      ? 'Your full name...'
                      : 'you@example.com'
                }
                className="rounded-none border-gray-800 bg-black text-white placeholder:text-gray-600 focus-visible:ring-white/30"
              />
              <Button
                type="submit"
                className="rounded-none bg-white text-black hover:bg-gray-200 px-6 text-xs font-mono uppercase tracking-wider"
              >
                Next
              </Button>
            </div>
          </form>
        )}

        {step === 'links' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input
                type="url"
                value={cvUrl}
                onChange={(e) => setCvUrl(e.target.value)}
                placeholder="CV / Resume link (optional)"
                className="rounded-none border-gray-800 bg-black text-white placeholder:text-gray-600 focus-visible:ring-white/30"
              />
              <Input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="GitHub profile URL (optional)"
                className="rounded-none border-gray-800 bg-black text-white placeholder:text-gray-600 focus-visible:ring-white/30"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                onClick={() => handleLinksSubmit(false)}
                className="rounded-none bg-white text-black hover:bg-gray-200 px-6 text-xs font-mono uppercase tracking-wider"
              >
                Continue
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleLinksSubmit(true)}
                className="rounded-none border-gray-800 text-gray-400 hover:text-white hover:border-white px-5 text-xs font-mono uppercase tracking-wider"
              >
                Skip Links
              </Button>
            </div>
          </div>
        )}

        {step === 'note' && (
          <form onSubmit={handleNoteSubmit} className="space-y-3">
            <Textarea
              rows={4}
              required
              autoFocus
              value={interestNote}
              onChange={(e) => setInterestNote(e.target.value)}
              placeholder={`Write a short note on your interest in ${resolvedSpecialization}...`}
              className="rounded-none border-gray-800 bg-black text-white placeholder:text-gray-600 focus-visible:ring-white/30"
            />
            <Button
              type="submit"
              className="rounded-none bg-white text-black hover:bg-gray-200 px-8 h-11 text-xs font-mono uppercase tracking-wider"
            >
              Continue
            </Button>
          </form>
        )}

        {step === 'queries' && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleFinalSubmit(false)
            }}
            className="space-y-3"
          >
            <Textarea
              rows={3}
              autoFocus
              value={queries}
              onChange={(e) => setQueries(e.target.value)}
              placeholder="Any questions, queries, or topics you'd like to be notified about (optional)..."
              className="rounded-none border-gray-800 bg-black text-white placeholder:text-gray-600 focus-visible:ring-white/30"
            />
            <div className="flex flex-wrap gap-3">
              <Button
                type="submit"
                disabled={submitting}
                className="rounded-none bg-white text-black hover:bg-gray-200 px-8 h-11 text-xs font-mono uppercase tracking-wider"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={submitting}
                onClick={() => handleFinalSubmit(true)}
                className="rounded-none border-gray-800 text-gray-400 hover:text-white hover:border-white px-5 h-11 text-xs font-mono uppercase tracking-wider"
              >
                No Queries / Skip
              </Button>
            </div>
          </form>
        )}

        {step === 'complete' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>
                Summary ready for {name} ({resolvedSpecialization})
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-xs font-mono uppercase tracking-wider hover:bg-gray-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send Directly via Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="text-xs font-mono text-red-400 border border-red-900/60 bg-red-950/20 px-4 py-2.5">
            {errorMsg}
          </div>
        )}
      </div>
    </div>
  )
}

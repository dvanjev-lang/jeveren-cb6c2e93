'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  BriefcaseIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  ChartBarIcon,
  BoltIcon,
  ArrowRightIcon,
  SparklesIcon,
  PlayIcon,
  CheckCircleIcon,
  StarIcon,
  GlobeAltIcon,
  ClockIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline'
import { BoltIcon as BoltSolid } from '@heroicons/react/24/solid'

const jobBoards = [
  { name: 'LinkedIn', color: 'bg-blue-600', logo: '💼', count: '28,400' },
  { name: 'Indeed', color: 'bg-indigo-600', logo: '🔍', count: '15,200' },
  { name: 'Glassdoor', color: 'bg-green-600', logo: '🏢', count: '6,800' },
  { name: 'AngelList', color: 'bg-orange-500', logo: '🚀', count: '2,100' },
]

const matchStats = [
  { label: 'Jobs Matched Today', value: '2,847', delta: '+12%', positive: true },
  { label: 'Avg Match Score', value: '87%', delta: '+3pts', positive: true },
  { label: 'Applications Sent', value: '142', delta: 'this week', positive: true },
]

const features = [
  {
    icon: MagnifyingGlassIcon,
    title: 'Multi-Board Scraping',
    desc: 'LinkedIn, Indeed & more scraped in real-time',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: SparklesIcon,
    title: 'AI CV Matching',
    desc: 'Claude API scores your fit for every role',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: DocumentTextIcon,
    title: 'Auto-Fill Forms',
    desc: 'Apply to jobs automatically with one click',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: ChartBarIcon,
    title: 'Analytics Dashboard',
    desc: 'Track performance per board & role type',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
]

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Software Engineer',
    avatar: 'SK',
    color: 'bg-blue-500',
    text: 'Got 3 interviews in my first week. The AI matching is scary accurate.',
    stars: 5,
  },
  {
    name: 'Marcus T.',
    role: 'Recruitment Lead',
    avatar: 'MT',
    color: 'bg-purple-500',
    text: 'We screen 500+ candidates daily. Cut our time-to-shortlist by 70%.',
    stars: 5,
  },
  {
    name: 'Priya M.',
    role: 'Freelance Designer',
    avatar: 'PM',
    color: 'bg-emerald-500',
    text: 'Finally a tool that actually understands what I\'m looking for.',
    stars: 5,
  },
]

const trustedLogos = ['LinkedIn', 'Indeed', 'Glassdoor', 'Monster', 'ZipRecruiter', 'AngelList']

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

function LiveJobCard({ delay = 0 }: { delay?: number }) {
  const [visible, setVisible] = useState(true)
  const jobs = [
    { title: 'Senior React Developer', company: 'Stripe', match: 94, board: 'LinkedIn', salary: '$120k-150k' },
    { title: 'Product Designer', company: 'Figma', match: 89, board: 'Indeed', salary: '$90k-110k' },
    { title: 'Data Engineer', company: 'Airbnb', match: 91, board: 'LinkedIn', salary: '$130k-160k' },
    { title: 'DevOps Lead', company: 'Shopify', match: 87, board: 'Indeed', salary: '$115k-140k' },
    { title: 'ML Engineer', company: 'OpenAI', match: 96, board: 'LinkedIn', salary: '$160k-200k' },
  ]
  const [currentJob, setCurrentJob] = useState(Math.floor(Math.random() * jobs.length))

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setCurrentJob((prev) => (prev + 1) % jobs.length)
        setVisible(true)
      }, 400)
    }, 3000 + delay)
    return () => clearInterval(interval)
  }, [delay, jobs.length])

  const job = jobs[currentJob]

  return (
    <div
      className={`transition-all duration-400 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 text-sm truncate">{job.title}</p>
            <p className="text-gray-500 text-xs mt-0.5">{job.company} · {job.board}</p>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                job.match >= 90
                  ? 'bg-green-100 text-green-700'
                  : 'bg-blue-100 text-blue-700'
              }`}
            >
              {job.match}% match
            </span>
            <span className="text-xs text-gray-400">{job.salary}</span>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 bg-gray-100 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full transition-all duration-1000 ${
                job.match >= 90 ? 'bg-green-500' : 'bg-blue-500'
              }`}
              style={{ width: `${job.match}%` }}
            />
          </div>
          <BoltSolid className="w-3 h-3 text-amber-500 flex-shrink-0" />
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'job-seekers' | 'recruiters' | 'freelancers'>('job-seekers')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  const tabContent = {
    'job-seekers': {
      headline: 'Land Your Dream Job',
      subline: 'AI-powered job matching that applies for you',
      cta: 'Start Free — No Credit Card',
      bullets: [
        'Match your CV against thousands of roles instantly',
        'Auto-fill application forms across all major boards',
        'Get alerts when perfect roles are posted',
      ],
    },
    recruiters: {
      headline: 'Screen Candidates at Scale',
      subline: 'Bulk screening with enterprise-grade accuracy',
      cta: 'Get API Access',
      bullets: [
        'Process 500+ candidate profiles per hour',
        'Rank applicants by role fit automatically',
        'Integrate with your existing ATS via REST API',
      ],
    },
    freelancers: {
      headline: 'Win More Contracts',
      subline: 'Find gigs that match your exact skill set',
      cta: 'Start Free Trial',
      bullets: [
        'Scan freelance boards alongside full-time roles',
        'Tailor proposals automatically per listing',
        'Track win rates by platform and category',
      ],
    },
  }

  const content = tabContent[activeTab]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 min-h-screen">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        />
        <div
          className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * -0.05}px)` }}
        />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-cyan-500/5 rounded-full blur-2xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(99,179,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,179,237,0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Announcement banner */}
      <div className="relative z-10 flex justify-center pt-6 px-4">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm px-4 py-2 rounded-full hover:bg-blue-500/20 transition-colors group"
        >
          <SparklesIcon className="w-4 h-4" />
          <span>Introducing AI batch applications — apply to 50 jobs in minutes</span>
          <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="text-center lg:text-left">
            {/* Persona tabs */}
            <div className="inline-flex bg-white/5 border border-white/10 rounded-xl p-1 mb-8 gap-1">
              {(
                [
                  { key: 'job-seekers', label: 'Job Seekers' },
                  { key: 'recruiters', label: 'Recruiters' },
                  { key: 'freelancers', label: 'Freelancers' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.key
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Headline */}
            <div className="mb-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                {content.headline.split(' ').slice(0, -2).join(' ')}{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
                  {content.headline.split(' ').slice(-2).join(' ')}
                </span>
              </h1>
              <p className="mt-4 text-xl text-gray-300 leading-relaxed">
                {content.subline}
              </p>
            </div>

            {/* Bullets */}
            <ul className="space-y-2.5 mb-8 text-left">
              {content.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* CTA form */}
            <div className="space-y-4">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                  <input
                    type="email"
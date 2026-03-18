'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  BriefcaseIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  ChartBarIcon,
  BoltIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  SparklesIcon,
  GlobeAltIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ClockIcon,
  StarIcon,
  PlayIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline'

const stats = [
  { label: 'Jobs Scraped Daily', value: '50,000+', icon: MagnifyingGlassIcon, color: 'text-blue-500' },
  { label: 'Applications Automated', value: '12,000+', icon: DocumentTextIcon, color: 'text-purple-500' },
  { label: 'Match Accuracy', value: '94%', icon: SparklesIcon, color: 'text-green-500' },
  { label: 'Time Saved / Week', value: '8 hrs', icon: ClockIcon, color: 'text-orange-500' },
]

const features = [
  {
    icon: GlobeAltIcon,
    title: 'Multi-Platform Scraping',
    description: 'Automatically scrape job listings from LinkedIn, Indeed, and 20+ other job boards in real-time. Never miss an opportunity.',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: SparklesIcon,
    title: 'AI-Powered CV Matching',
    description: 'Claude AI analyzes your CV against job descriptions and provides a compatibility score with detailed reasoning and improvement tips.',
    color: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: BoltIcon,
    title: 'Auto-Apply Technology',
    description: 'Automatically fill and submit application forms across platforms. Apply to hundreds of matching jobs while you sleep.',
    color: 'from-orange-500 to-orange-600',
    bg: 'bg-orange-50',
  },
  {
    icon: ChartBarIcon,
    title: 'Analytics Dashboard',
    description: 'Track applications, response rates, and performance metrics per job board. Optimize your job search strategy with data.',
    color: 'from-green-500 to-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: UserGroupIcon,
    title: 'Team & Recruiter Tools',
    description: 'Bulk screening for recruitment teams. API access, candidate pipelines, and collaborative workflows built for scale.',
    color: 'from-pink-500 to-pink-600',
    bg: 'bg-pink-50',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Smart Filters & Alerts',
    description: 'Set custom criteria for salary, location, seniority, and keywords. Get instant notifications for perfect matches.',
    color: 'from-teal-500 to-teal-600',
    bg: 'bg-teal-50',
  },
]

const plans = [
  {
    name: 'Starter',
    price: 29,
    period: 'mo',
    description: 'Perfect for active job seekers',
    features: [
      '500 jobs scraped / month',
      '50 auto-applications / month',
      'LinkedIn & Indeed access',
      'AI CV matching (Claude)',
      'Basic analytics dashboard',
      'Email alerts',
    ],
    cta: 'Start Free Trial',
    popular: false,
    color: 'border-gray-200',
    buttonColor: 'bg-brand-600 hover:bg-brand-700 text-white',
  },
  {
    name: 'Professional',
    price: 59,
    period: 'mo',
    description: 'For serious job hunters & freelancers',
    features: [
      '5,000 jobs scraped / month',
      '500 auto-applications / month',
      '20+ job boards',
      'Advanced AI matching + coaching',
      'Full analytics + export',
      'Priority support',
      'Custom cover letters (AI)',
      'Application tracking CRM',
    ],
    cta: 'Start Free Trial',
    popular: true,
    color: 'border-brand-500',
    buttonColor: 'bg-brand-600 hover:bg-brand-700 text-white',
  },
  {
    name: 'Enterprise',
    price: 99,
    period: 'mo',
    description: 'For recruitment teams & agencies',
    features: [
      'Unlimited job scraping',
      'Unlimited applications',
      'All job boards + custom sources',
      'API access (REST + webhooks)',
      'Team collaboration tools',
      'Bulk candidate screening',
      'White-label option',
      'Dedicated account manager',
    ],
    cta: 'Contact Sales',
    popular: false,
    color: 'border-gray-200',
    buttonColor: 'bg-gray-900 hover:bg-gray-800 text-white',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer',
    avatar: 'SC',
    avatarColor: 'bg-blue-500',
    quote: 'I landed my dream job in 3 weeks using JobFlow. The AI matching saved me hours of scrolling and the auto-apply feature is incredible.',
    rating: 5,
  },
  {
    name: 'Marcus van der Berg',
    role: 'Recruitment Lead @ TechCorp',
    avatar: 'MV',
    avatarColor: 'bg-purple-500',
    quote: 'We screen 10x more candidates now. The API integration with our ATS was seamless and the analytics help us optimize our sourcing.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Freelance Designer',
    avatar: 'PS',
    avatarColor: 'bg-pink-500',
    quote: 'As a freelancer, finding contracts was exhausting. JobFlow automates the boring parts so I can focus on the work I love.',
    rating: 5,
  },
]

const jobBoards = [
  { name: 'LinkedIn', logo: '🔵', color: 'bg-blue-100 text-blue-700' },
  { name: 'Indeed', logo: '🔷', color: 'bg-indigo-100 text-indigo-700' },
  { name: 'Glassdoor', logo: '🟢', color: 'bg-green-100 text-green-700' },
  { name: 'Monster', logo: '🟣', color: 'bg-purple-100 text-purple-700' },
  { name: 'ZipRecruiter', logo: '🟠', color: 'bg-orange-100 text-orange-700' },
  { name: 'Dice', logo: '🔴', color: 'bg-red-100 text-red-700' },
  { name: 'AngelList', logo: '⚫', color: 'bg-gray-100 text-gray-700' },
  { name: 'RemoteOK', logo: '🌍', color: 'bg-teal-100 text-teal-700' },
]

const liveJobs = [
  { title: 'Senior React Developer', company: 'Stripe', location: 'Amsterdam, NL', match: 96, board: 'LinkedIn', salary: '€85k-110k', time: '2m ago' },
  { title: 'Full Stack Engineer', company: 'Booking.com', location: 'Remote', match: 89, board: 'Indeed', salary: '€75k-95k', time: '5m ago' },
  { title: 'Frontend Developer', company: 'Adyen', location: 'Amsterdam, NL', match: 92, board: 'LinkedIn', salary: '€70k-90k', time: '12m ago' },
  { title: 'Product Designer', company: 'ASML', location: 'Eindhoven, NL', match: 78, board: 'Glassdoor', salary: '€65k-85k', time: '18m ago' },
  { title: 'DevOps Engineer', company: 'Philips', location: 'Remote', match: 85, board: 'Indeed', salary: '€80k-100k', time: '25m ago' },
]

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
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
    return () => clearInterval(timer)
  }, [target])

  return <span>{count.toLocaleString()}{suffix}</span>
}

export default function HomePage() {
  const [activeJobIndex, setActiveJobIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setActiveJobIndex(prev => (prev + 1) % liveJobs.length)
        setIsAnimating(false)
      }, 300)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center">
                <BriefcaseIcon className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">JobFlow</span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-brand-100 text-brand-700 ml-1">Beta</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
              <a href="#testimonials" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Reviews</a>
              <a href="#api" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">API</a>
            </div>

            <div className="flex items-center gap-3">
              <button className="hidden sm:block text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
                Sign In
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm font-semibold rounded-lg hover:bg-brand-700 transition-colors shadow-sm">
                Get Started Free
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-20 pb-32">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-100 rounded-full opacity-40 blur-3xl" />
          <div className="absolute top-20 -left-20 w-72 h-72 bg-purple-100 rounded-full opacity-30 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-brand-200 shadow-sm mb-8">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-gray-700">
                Live: <span className="text-brand-600 font-semibold">2,847 jobs</span> scraped in the last hour
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight mb-6 leading-tight">
              Apply to{' '}
              <span className="relative">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600">
                  100 jobs
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8C50 3 100 1 150 6C200 11 250 9 298 4" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="300" y2="0">
                      <stop stopColor="#6172f3"/>
                      <stop offset="1" stopColor="#9333ea"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {' '}while you sleep
            </h1>

            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              JobFlow scrapes LinkedIn, Indeed & 20+ job boards, uses Claude AI to match your CV, and automatically submits applications — so you can focus on interviews, not scrolling.
            </p>

            <div className="flex flex-col sm:flex-row items
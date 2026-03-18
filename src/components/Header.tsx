'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BriefcaseIcon,
  Bars3Icon,
  XMarkIcon,
  BellIcon,
  ChevronDownIcon,
  SparklesIcon,
  MagnifyingGlassIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  CreditCardIcon,
  QuestionMarkCircleIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline'
import { BoltIcon } from '@heroicons/react/24/solid'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: ChartBarIcon,
  },
  {
    name: 'Job Search',
    href: '/jobs',
    icon: MagnifyingGlassIcon,
    badge: 'Live',
  },
  {
    name: 'My Applications',
    href: '/applications',
    icon: DocumentTextIcon,
  },
  {
    name: 'CV Matcher',
    href: '/cv-matcher',
    icon: SparklesIcon,
    badge: 'AI',
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: ChartBarIcon,
  },
]

const userMenuItems = [
  { name: 'Your Profile', href: '/profile', icon: UserCircleIcon },
  { name: 'Settings', href: '/settings', icon: CogIcon },
  { name: 'Billing', href: '/billing', icon: CreditCardIcon },
  { name: 'Help & Support', href: '/support', icon: QuestionMarkCircleIcon },
]

const notifications = [
  {
    id: 1,
    title: 'New job match found',
    description: 'Senior Frontend Developer at Stripe - 94% match',
    time: '2 min ago',
    unread: true,
    type: 'match',
  },
  {
    id: 2,
    title: 'Application submitted',
    description: 'Your application to Vercel was successfully submitted',
    time: '1 hour ago',
    unread: true,
    type: 'success',
  },
  {
    id: 3,
    title: 'Scrape completed',
    description: '1,247 new jobs scraped from LinkedIn & Indeed',
    time: '3 hours ago',
    unread: false,
    type: 'info',
  },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isLoggedIn] = useState(true)
  const pathname = usePathname()

  const isLandingPage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('[data-menu="user"]')) setUserMenuOpen(false)
      if (!target.closest('[data-menu="notifications"]')) setNotificationsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || !isLandingPage
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="relative">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-blue-200 transition-shadow">
                    <BriefcaseIcon className="w-4.5 h-4.5 text-white" style={{ width: '18px', height: '18px' }} />
                  </div>
                  <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
                </div>
                <div className="flex flex-col leading-none">
                  <span
                    className={`font-bold text-lg tracking-tight transition-colors ${
                      scrolled || !isLandingPage ? 'text-gray-900' : 'text-white'
                    }`}
                  >
                    JobScraper
                  </span>
                  <span className="text-[10px] font-medium text-blue-500 tracking-widest uppercase -mt-0.5">
                    AI Powered
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation - only show when logged in */}
              {isLoggedIn && (
                <div className="hidden lg:flex items-center gap-1">
                  {navigation.map((item) => {
                    const isActive = pathname.startsWith(item.href)
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${
                          isActive
                            ? 'bg-blue-50 text-blue-700'
                            : scrolled || !isLandingPage
                            ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                            : 'text-white/80 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <item.icon className="w-4 h-4 flex-shrink-0" />
                        {item.name}
                        {item.badge && (
                          <span
                            className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                              item.badge === 'AI'
                                ? 'bg-purple-100 text-purple-700'
                                : item.badge === 'Live'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {isActive && (
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-blue-600 rounded-full" />
                        )}
                      </Link>
                    )
                  })}
                </div>
              )}

              {/* Public navigation for landing page */}
              {!isLoggedIn && (
                <div className="hidden md:flex items-center gap-1">
                  {['Features', 'Pricing', 'For Recruiters', 'Blog'].map((item) => (
                    <Link
                      key={item}
                      href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                        scrolled
                          ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                          : 'text-white/80 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  {/* Quick scrape button */}
                  <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-sm hover:shadow-md hover:shadow-blue-200 active:scale-95">
                    <BoltIcon className="w-3.5 h-3.5" />
                    Scrape Now
                  </button>

                  {/* Notifications */}
                  <div className="relative" data-menu="notifications">
                    <button
                      onClick={() => {
                        setNotificationsOpen(!notificationsOpen)
                        setUserMenuOpen(false)
                      }}
                      className={`relative p-2 rounded-lg transition-colors ${
                        scrolled || !isLandingPage
                          ? 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <BellIcon className="w-5 h-5" />
                      {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
                      )}
                    </button>

                    {/* Notifications dropdown */}
                    {notificationsOpen && (
                      <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
                          <h3 className="font-semibold text-gray-900 text-sm">Notifications</h3>
                          {unreadCount > 0 && (
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                              {unreadCount} new
                            </span>
                          )}
                        </div>
                        <div className="divide-y divide-gray-50">
                          {notifications.map((notification) => (
                            <div
                              key={notification.id}
                              className={`flex gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer ${
                                notification.unread ? 'bg-blue-50/30' : ''
                              }`}
                            >
                              <div
                                className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                                  notification.type === 'match'
                                    ? 'bg-purple-500'
                                    : notification.type === 'success'
                                    ? 'bg-emerald-500'
                                    : 'bg-blue-500'
                                } ${notification.unread ? 'opacity-100' : 'opacity-0'}`}
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {notification.title}
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                                  {notification.description}
                                </p>
                                <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="px-4 py-3 border-t border-gray-50">
                          <Link
                            href="/notifications"
                            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                            onClick={() => setNotificationsOpen(false)}
                          >
                            View all notifications →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* User menu */}
                  <div className="relative" data-menu="user">
                    <button
                      onClick={() => {
                        setUserMenuOpen(!userMenuOpen)
                        setNotificationsOpen(false)
                      }}
                      className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                        JD
                      </div>
                      <div className="hidden sm:block text-left">
                        <p className={`text-xs font-semibold leading-none ${scrolled || !isLandingPage ? 'text-gray-900' : 'text-white'}`}>
                          John Doe
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5">Pro Plan</p>
                      </div>
                      <ChevronDownIcon
                        className={`w-3.5 h-3.5 transition-transform ${userMenuOpen ? 'rotate-180' : ''} ${
                          scrolled || !isLandingPage ? 'text-gray-400' : 'text-white/60'
                        }`}
                      />
                    </button>

                    {/* User dropdown */}
                    {userMenuOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                        <div className="px-4 py-3 border-b border-gray-50">
                          <p className="text-sm font-semibold text-gray-900">John Doe</p>
                          <p className="text-xs text-gray-500">john@example.com</p>
                          <div className="flex items-center
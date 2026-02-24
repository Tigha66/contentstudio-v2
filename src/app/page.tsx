'use client'
import { useState } from 'react'
import { 
  Sparkles, PenTool, Calendar, BarChart3, Settings, Plus, Copy, Download, 
  Zap, Hash, Image, FileText, Mail, Share2, Search, TrendingUp, 
  Target, Clock, CheckCircle, Star, ArrowRight, Users, DollarSign,
  MessageSquare, Globe, Video, Music, Palette
} from 'lucide-react'

const plans = [
  { name: 'Free', price: '$0', period: 'forever', features: ['10 content pieces/month', 'Basic templates', 'Email support'], popular: false },
  { name: 'Pro', price: '$9', period: '/month', features: ['100 content pieces/month', 'All templates', 'SEO optimizer', 'Priority support', 'Analytics'], popular: true },
  { name: 'Team', price: '$29', period: '/month', features: ['Unlimited content', 'Team collaboration', 'API access', 'Custom branding', '24/7 support'], popular: false },
]

const contentTypes = [
  { id: 'blog', name: 'Blog Post', icon: FileText, color: 'from-blue-500 to-cyan-500', desc: 'Full articles & guides' },
  { id: 'social', name: 'Social Media', icon: Share2, color: 'from-pink-500 to-rose-500', desc: 'Posts for all platforms' },
  { id: 'email', name: 'Email Newsletter', icon: Mail, color: 'from-green-500 to-emerald-500', desc: 'Drip campaigns' },
  { id: 'seo', name: 'SEO Content', icon: Search, color: 'from-purple-500 to-violet-500', desc: 'Optimized articles' },
  { id: 'video', name: 'Video Script', icon: Video, color: 'from-red-500 to-orange-500', desc: 'YouTube & reels' },
  { id: 'ads', name: 'Ad Copy', icon: Zap, color: 'from-yellow-500 to-amber-500', desc: 'Facebook, Google, LinkedIn' },
]

const recentContent = [
  { id: 1, title: '10 Tips for Remote Work Productivity', type: 'blog', status: 'published', date: '2 hours ago', views: 1250 },
  { id: 2, title: 'New Product Launch Announcement', type: 'social', status: 'draft', date: '5 hours ago', views: 0 },
  { id: 3, title: 'Weekly Newsletter - Issue #45', type: 'email', status: 'scheduled', date: 'Yesterday', views: 0 },
  { id: 4, title: 'SEO Guide for Small Business', type: 'seo', status: 'published', date: '2 days ago', views: 3420 },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showGenerate, setShowGenerate] = useState(false)
  const [selectedType, setSelectedType] = useState('')
  const [prompt, setPrompt] = useState('')
  const [generated, setGenerated] = useState('')
  const [generating, setGenerating] = useState(false)
  const [loading, setLoading] = useState('')

  const handleSubscribe = async (plan: string) => {
    setLoading(plan)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, appName: 'ContentStudio' })
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Checkout error. Please try again.')
      }
    } catch (e) {
      alert('Error processing checkout')
    }
    setLoading('')
  }

  const generate = () => {
    setGenerating(true)
    setTimeout(() => {
      setGenerated(`📝 **${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Content Generated**

Based on your prompt: "${prompt}"

Here's AI-generated content for your ${selectedType}:

---

**Headline:** ${prompt.split(' ').slice(0, 5).join(' ').replace(/[^a-zA-Z ]/g, '')} - The Ultimate Guide

**Introduction:**
In today's fast-paced digital landscape, ${prompt.toLowerCase()} has become more important than ever. This comprehensive guide will walk you through everything you need to know.

**Key Points:**
1. Understanding the fundamentals
2. Best practices for implementation
3. Common mistakes to avoid
4. Advanced strategies for growth
5. Tools and resources to use

**Call to Action:**
Ready to get started? Subscribe to our newsletter for more tips!

---

💡 Tip: Edit this content to match your brand voice and add your own insights.`)
      setGenerating(false)
    }, 2000)
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'generate', label: 'Generate', icon: Sparkles },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">ContentStudio</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-sm">Free Plan</span>
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
              U
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium whitespace-nowrap transition ${activeTab === tab.id ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}>
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: 'Total Content', value: '247', icon: FileText, change: '+12%' },
                { label: 'Published', value: '189', icon: CheckCircle, change: '+8%' },
                { label: 'Total Views', value: '45.2K', icon: TrendingUp, change: '+23%' },
                { label: 'Credits Left', value: '73', icon: Zap, change: 'Free' },
              ].map(stat => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className="w-5 h-5 text-indigo-400" />
                    <span className="text-green-400 text-sm">{stat.change}</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Quick Generate */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-2">Create New Content</h2>
              <p className="text-indigo-100 mb-6">Generate blog posts, social media, emails, and more in seconds</p>
              <button onClick={() => setActiveTab('generate')} className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-50 transition">
                <Sparkles className="w-5 h-5" /> Start Generating
              </button>
            </div>

            {/* Recent Content */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4">Recent Content</h3>
              <div className="space-y-3">
                {recentContent.map(content => (
                  <div key={content.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{content.title}</p>
                        <p className="text-slate-400 text-sm">{content.type} • {content.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs ${content.status === 'published' ? 'bg-green-500/20 text-green-400' : content.status === 'scheduled' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-slate-500/20 text-slate-400'}`}>
                        {content.status}
                      </span>
                      {content.views > 0 && <span className="text-slate-400 text-sm">{content.views.toLocaleString()} views</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Generate */}
        {activeTab === 'generate' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Generate Content</h2>
                
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {contentTypes.map(type => (
                    <button key={type.id} onClick={() => setSelectedType(type.id)} className={`p-4 rounded-xl text-left transition ${selectedType === type.id ? 'bg-indigo-500/30 border-2 border-indigo-500' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}>
                      <type.icon className={`w-6 h-6 mb-2 bg-gradient-to-r ${type.color} bg-clip-text text-transparent`} />
                      <p className="text-white font-medium text-sm">{type.name}</p>
                    </button>
                  ))}
                </div>

                <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Describe what you want to create... e.g., 'Write a blog post about remote work productivity tips for 2026'" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 h-32 mb-4" />

                <button onClick={generate} disabled={!selectedType || !prompt || generating} className="w-full bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition">
                  {generating ? <Sparkles className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  {generating ? 'Generating...' : 'Generate Content'}
                </button>
              </div>

              {generated && (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">Generated Content</h3>
                    <div className="flex gap-2">
                      <button className="text-slate-400 hover:text-white p-2"><Copy className="w-4 h-4" /></button>
                      <button className="text-slate-400 hover:text-white p-2"><Download className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <pre className="text-white/80 whitespace-pre-wrap font-sono text-sm">{generated}</pre>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">Content Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Tone</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-white">
                      <option>Professional</option>
                      <option>Casual</option>
                      <option>Friendly</option>
                      <option>Humorous</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">Length</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-white">
                      <option>Short (~200 words)</option>
                      <option>Medium (~500 words)</option>
                      <option>Long (~1000 words)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm mb-2">SEO Keywords</label>
                    <input placeholder="keyword1, keyword2" className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-white placeholder-slate-500" />
                  </div>
                </div>
              </div>

              <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span className="text-white font-semibold">Pro Tip</span>
                </div>
                <p className="text-indigo-200 text-sm">Be specific with your prompts for better results. Include your target audience and desired outcome.</p>
              </div>
            </div>
          </div>
        )}

        {/* Calendar */}
        {activeTab === 'calendar' && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Content Calendar</h2>
            <div className="grid grid-cols-7 gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                <div key={day} className="text-center text-slate-400 font-medium py-2">{day}</div>
              ))}
              {Array.from({ length: 28 }, (_, i) => (
                <div key={i} className={`p-3 rounded-xl min-h-[80px] ${i < 5 ? 'bg-white/5' : 'bg-transparent'}`}>
                  <p className="text-slate-500 text-sm">{i + 1}</p>
                  {i === 2 && <div className="mt-1 bg-green-500/20 text-green-400 text-xs p-1 rounded">Blog Post</div>}
                  {i === 5 && <div className="mt-1 bg-blue-500/20 text-blue-400 text-xs p-1 rounded">Social</div>}
                  {i === 8 && <div className="mt-1 bg-purple-500/20 text-purple-400 text-xs p-1 rounded">Email</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Total Views', value: '45,231', change: '+23%' },
                { label: 'Avg. Engagement', value: '4.2%', change: '+1.2%' },
                { label: 'Content Score', value: '87', change: 'Good' },
              ].map(stat => (
                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                  <p className="text-green-400 text-sm mt-1">{stat.change}</p>
                </div>
              ))}
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4">Performance Over Time</h3>
              <div className="h-64 flex items-end justify-between gap-2">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-slate-500">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <span key={m}>{m}</span>)}
              </div>
            </div>
          </div>
        )}

        {/* Pricing */}
        {activeTab === 'pricing' && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-2">Simple, Transparent Pricing</h2>
              <p className="text-slate-400">Choose the plan that fits your content needs</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {plans.map(plan => (
                <div key={plan.name} className={`bg-white/5 border rounded-2xl p-6 ${plan.popular ? 'border-indigo-500 ring-2 ring-indigo-500/30' : 'border-white/10'}`}>
                  {plan.popular && <span className="bg-indigo-500 text-white text-xs px-3 py-1 rounded-full">Most Popular</span>}
                  <h3 className="text-xl font-bold text-white mt-3">{plan.name}</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map(f => (
                      <li key={f} className="text-slate-300 text-sm flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => handleSubscribe(plan.name)} disabled={loading === plan.name || plan.price === '$0'} className={`w-full mt-6 py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 ${plan.popular ? 'bg-indigo-500 hover:bg-indigo-400 text-white' : 'bg-white/10 hover:bg-white/20 text-white'} disabled:opacity-50`}>
                    {loading === plan.name ? 'Processing...' : plan.price === '$0' ? 'Get Started' : `Subscribe ${plan.price}/mo`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

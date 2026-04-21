import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  BadgeCheck, 
  Building2, 
  Cog, 
  Factory, 
  Gauge, 
  Handshake, 
  Layers, 
  Mail, 
  MapPin, 
  Phone, 
  Rocket, 
  Sparkles, 
  Truck, 
  ClipboardList,
  Calendar,
  User,
  MessageCircle,
  ShieldCheck
} from 'lucide-react'
import { machines, products, testimonials } from '../data'
import PartnerSlider from '../components/PartnerSlider'
import CertificationSection from '../components/CertificationSection'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, amount: 0.2 },
}

export default function Home() {
  const machineSliderRef = useRef<HTMLDivElement | null>(null)
  const testimonialRef = useRef<HTMLDivElement | null>(null)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [machineIndex, setMachineIndex] = useState(0)
  
  // Visit Form State
  const [visitForm, setVisitForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    date: '',
    purpose: ''
  })
  const [visitStatus, setVisitStatus] = useState('')

  // RFQ Form State
  const [rfqValues, setRfqValues] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    requirement: '',
  })
  const [rfqStatus, setRfqStatus] = useState('')

  // Auto-slide testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (testimonialRef.current) {
      testimonialRef.current.scrollTo({ 
        left: testimonialIndex * testimonialRef.current.clientWidth, 
        behavior: 'smooth' 
      })
    }
  }, [testimonialIndex])

  const handleMachineScroll = (direction: 'left' | 'right') => {
    if (!machineSliderRef.current) return
    const offset = direction === 'left' ? -300 : 300
    machineSliderRef.current.scrollBy({ left: offset, behavior: 'smooth' })
    
    // Approximate index update
    const scrollPos = machineSliderRef.current.scrollLeft + offset
    const index = Math.round(scrollPos / 300)
    setMachineIndex(Math.max(0, Math.min(index, machines.length - 1)))
  }

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!visitForm.email || !visitForm.name) return
    setVisitStatus('Request sent! Our team will contact you to confirm the visit.')
    setVisitForm({ name: '', company: '', phone: '', email: '', date: '', purpose: '' })
    window.location.href = `mailto:shrilaxmienterprises7@gmail.com?subject=Factory Visit Request&body=Name: ${visitForm.name}%0D%0ACompany: ${visitForm.company}%0D%0APurpose: ${visitForm.purpose}`
  }

  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setRfqStatus('Thank you! Our team will respond within 24 hours.')
    setRfqValues({ name: '', company: '', phone: '', email: '', requirement: '' })
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0">
          <img src="/images/hero.jpg" alt="CNC" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/40" />
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div {...fadeUp}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-blue-200 md:text-xs">
              Precision CNC Machining · Since 1999
            </div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl tracking-tight">
              Precision CNC Machining Experts Since 1999
            </h1>
            <p className="mt-6 text-base text-slate-300 md:text-lg lg:max-w-xl leading-relaxed">
              Trusted by procurement teams for reliable, high-precision CNC turning and machining. We combine advanced machinery with strict quality controls to deliver complex parts on time.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-blue-500"
              >
                Get a Detailed Quote
                <Rocket className="ml-2 h-4 w-4" />
              </button>
              <button 
                onClick={() => document.getElementById('factory-visit')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
              >
                Schedule Factory Visit
              </button>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="hidden lg:block">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300"><Building2 /></div>
                  <div>
                    <p className="text-xs text-slate-400">Response Advantage</p>
                    <p className="text-base font-semibold">RFQ processing within 24 hours</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6">
                  <p className="text-xs font-bold uppercase text-blue-400">Core Services</p>
                  <ul className="mt-4 space-y-3 text-sm text-slate-200">
                    <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-blue-400" /> Precision CNC Turning</li>
                    <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-blue-400" /> Multi-Axis Machining</li>
                    <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-blue-400" /> Prototype Development</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partner Marquee */}
      <PartnerSlider />

      {/* About Section */}
      <section id="about" className="bg-slate-50 py-20 section-padding">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2 lg:items-center">
          <motion.div {...fadeUp}>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Our Legacy</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">Trusted CNC manufacturing hub in North India since 1999</h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <p>Shri Laxmi Enterprises delivers precision CNC machining solutions for industries that demand perfection. Our Faridabad facility is equipped with modern high-speed turning centers staffed by expert engineers.</p>
              <p>We go beyond manufacturing; we partner with you to optimize drawings for production, ensuring you get the highest quality at the most competitive costs.</p>
            </div>
            <div className="mt-10 flex gap-4">
               <div className="flex items-center gap-3">
                 <div className="text-3xl font-bold text-blue-600">25+</div>
                 <div className="text-xs font-bold uppercase text-slate-500">Years of<br/>Excellence</div>
               </div>
               <div className="h-10 w-px bg-slate-200 mx-4" />
               <div className="flex items-center gap-3">
                 <div className="text-3xl font-bold text-blue-600">500+</div>
                 <div className="text-xs font-bold uppercase text-slate-500">Components<br/>Delivered</div>
               </div>
            </div>
          </motion.div>
          <div className="relative">
             <img src="/images/factory.jpg" alt="Factory" className="rounded-3xl shadow-2xl" />
             <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-6 shadow-xl lg:block">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-sm font-bold">ISO Certified</p>
                    <p className="text-xs text-slate-500">Quality Management</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Machine Infrastructure */}
      <section id="machines" className="bg-white py-20 section-padding">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Our Shop Floor</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">Modern CNC Infrastructure</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleMachineScroll('left')} className="rounded-full border border-slate-200 p-3 hover:bg-slate-50">←</button>
              <button onClick={() => handleMachineScroll('right')} className="rounded-full border border-slate-200 p-3 hover:bg-slate-50">→</button>
            </div>
          </div>
          <div 
            ref={machineSliderRef}
            className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-8"
          >
            {machines.map((machine) => (
              <div key={machine.id} className="min-w-[280px] sm:min-w-[320px] snap-center">
                 <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                   <Link to={`/machines/${machine.id}`} className="block">
                     <h3 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition">{machine.name}</h3>
                   </Link>
                   <p className="mt-2 text-xs font-semibold text-blue-600 uppercase tracking-wider">{machine.spec}</p>
                   <p className="mt-4 text-sm text-slate-600 line-clamp-2">{machine.desc}</p>
                   <Link 
                    to={`/machines/${machine.id}`}
                    className="mt-6 inline-flex items-center text-xs font-bold text-blue-600 hover:underline"
                   >
                     View Capabilities →
                   </Link>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities / Products */}
      <section id="capabilities" className="bg-slate-900 py-20 section-padding text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">Machined Components</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Precision Parts Manufactured</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <motion.div 
                key={product.id} 
                whileHover={{ y: -5 }}
                className="group rounded-3xl bg-white/5 border border-white/10 p-8 shadow-sm transition-colors hover:bg-white/10"
              >
                <div className="mb-6 h-12 w-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <Cog className="h-6 w-6" />
                </div>
                <Link to={`/products/${product.id}`}>
                  <h3 className="text-xl font-bold group-hover:text-blue-400 transition">{product.title}</h3>
                </Link>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{product.desc}</p>
                <Link to={`/products/${product.id}`} className="mt-6 inline-flex items-center text-xs font-bold text-blue-400">
                  Read More
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <CertificationSection />

      {/* Testimonials */}
      <section className="bg-slate-50 py-20 section-padding overflow-hidden">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Client Feedback</p>
            <h2 className="mt-4 text-3xl font-bold">Trusted by Industry Leaders</h2>
          </div>
          <div 
            ref={testimonialRef}
            className="flex snap-x snap-mandatory overflow-x-hidden no-scrollbar"
          >
            {testimonials.map((t, i) => (
              <div key={i} className="min-w-full snap-center px-4">
                <div className="bg-white rounded-3xl p-10 shadow-sm text-center">
                  <p className="text-4xl text-blue-100 font-serif mb-4">“</p>
                  <p className="text-lg md:text-xl text-slate-700 font-medium italic leading-relaxed">
                    {t.quote}
                  </p>
                  <div className="mt-8">
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-900">{t.name}</p>
                    <div className="mt-2 flex justify-center gap-1">
                      {[...Array(5)].map((_, idx) => <Sparkles key={idx} className="h-3 w-3 text-amber-400 fill-amber-400" />)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-1.5">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setTestimonialIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === testimonialIndex ? 'bg-blue-600 w-8' : 'bg-slate-200 w-2'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Visit Form Section */}
      <section id="factory-visit" className="bg-white py-20 section-padding border-y border-slate-100">
        <div className="mx-auto max-w-6xl px-4 grid gap-12 lg:grid-cols-2 lg:items-center">
           <div>
             <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Inspection & Audit</p>
             <h2 className="mt-4 text-3xl font-bold">Schedule a Factory Visit</h2>
             <p className="mt-4 text-slate-600 leading-relaxed">
               We welcome procurement officers and engineering teams to audit our facility. Witness our quality control processes and modern CNC setup firsthand.
             </p>
             <ul className="mt-8 space-y-4">
               {[
                 { text: 'Guided Shopfloor Tour', icon: Factory },
                 { text: 'Quality Control Lab Inspection', icon: ShieldCheck },
                 { text: 'Engineering Consultation', icon: Cog },
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                   <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600"><item.icon className="h-5 w-5"/></div>
                   {item.text}
                 </li>
               ))}
             </ul>
           </div>
           <div className="bg-slate-50 rounded-3xl p-8 shadow-sm">
             <form onSubmit={handleVisitSubmit} className="space-y-4">
               <div className="grid gap-4 sm:grid-cols-2">
                 <div className="space-y-1.5">
                   <label className="text-xs font-bold text-slate-500 flex items-center gap-2"><User size={12}/> Name</label>
                   <input 
                    type="text" 
                    required 
                    value={visitForm.name}
                    onChange={e => setVisitForm({...visitForm, name: e.target.value})}
                    placeholder="Full Name" 
                    className="w-full rounded-xl border-slate-200 text-sm p-3 focus:ring-blue-500 focus:border-blue-500" 
                   />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-xs font-bold text-slate-500 flex items-center gap-2"><Building2 size={12}/> Company</label>
                   <input 
                    type="text" 
                    required 
                    value={visitForm.company}
                    onChange={e => setVisitForm({...visitForm, company: e.target.value})}
                    placeholder="Company Name" 
                    className="w-full rounded-xl border-slate-200 text-sm p-3" 
                   />
                 </div>
               </div>
               <div className="grid gap-4 sm:grid-cols-2">
                 <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 flex items-center gap-2"><Mail size={12}/> Email</label>
                    <input 
                      type="email" 
                      required 
                      value={visitForm.email}
                      onChange={e => setVisitForm({...visitForm, email: e.target.value})}
                      placeholder="Email Address" 
                      className="w-full rounded-xl border-slate-200 text-sm p-3" 
                    />
                 </div>
                 <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 flex items-center gap-2"><Calendar size={12}/> Preferred Date</label>
                    <input 
                      type="date" 
                      required 
                      value={visitForm.date}
                      onChange={e => setVisitForm({...visitForm, date: e.target.value})}
                      className="w-full rounded-xl border-slate-200 text-sm p-3" 
                    />
                 </div>
               </div>
               <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Purpose of Visit</label>
                  <textarea 
                    rows={3} 
                    value={visitForm.purpose}
                    onChange={e => setVisitForm({...visitForm, purpose: e.target.value})}
                    placeholder="Tell us what you would like to inspect..." 
                    className="w-full rounded-xl border-slate-200 text-sm p-3 resize-none" 
                  />
               </div>
               <button className="w-full rounded-xl bg-blue-600 py-4 text-sm font-bold text-white shadow-lg hover:bg-blue-700 transition">
                 Schedule Visit
               </button>
               {visitStatus && <p className="text-center text-xs font-bold text-emerald-600">{visitStatus}</p>}
             </form>
           </div>
        </div>
      </section>

      {/* RFQ / Contact */}
      <section id="contact" className="bg-slate-900 py-20 section-padding text-white">
        <div className="mx-auto max-w-6xl px-4 grid gap-12 lg:grid-cols-[1fr_0.8fr]">
           <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">Contact Us</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl text-white">Let's discuss your machining requirements</h2>
              <p className="mt-4 text-slate-400">Our engineering team is ready to analyze your technical drawings and provide a structured RFQ response.</p>
              
              <div className="mt-10 space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 text-blue-400"><Phone /></div>
                    <div>
                      <p className="text-xs font-bold text-slate-500">Phone</p>
                      <p className="font-bold">+91 8887373451</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 text-blue-400"><Mail /></div>
                    <div>
                      <p className="text-xs font-bold text-slate-500">Email</p>
                      <p className="font-bold">sales@shrilaxmienterprises.in</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 text-blue-400"><MapPin /></div>
                    <div>
                      <p className="text-xs font-bold text-slate-500">Location</p>
                      <p className="font-bold max-w-xs">E55, SEC- 23, 24, Opp. Punjab Rolling Mill Chowk, Faridabad, Haryana</p>
                    </div>
                 </div>
              </div>

              {/* Map */}
              <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 aspect-video lg:aspect-auto lg:h-64 shadow-2xl">
                 <iframe
                    title="Location Mar"
                    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3511.026365022248!2d77.2987851!3d28.3527922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDIxJzEwLjEiTiA3N8KwMTcnNTUuNiJF!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
                    allowFullScreen={true}
                    loading="lazy"
                  />
              </div>
           </div>
           
           <div className="bg-white rounded-3xl p-8 shadow-2xl text-slate-900 border border-slate-100">
             <div className="mb-6 flex items-center gap-4">
                <img src="/images/logo.png" className="h-12 w-12 rounded-xl" alt="Logo" />
                <div>
                   <p className="text-xs font-bold uppercase text-blue-600">RFQ Desk</p>
                   <p className="text-sm font-semibold">Fast response in 24h</p>
                </div>
             </div>
             <form onSubmit={handleRfqSubmit} className="space-y-4">
               <input 
                type="text" 
                required 
                value={rfqValues.name}
                onChange={e => setRfqValues({...rfqValues, name: e.target.value})}
                placeholder="Your Name" 
                className="w-full rounded-xl border-slate-200 p-3.5 text-sm" 
               />
               <input 
                type="text" 
                required 
                value={rfqValues.company}
                onChange={e => setRfqValues({...rfqValues, company: e.target.value})}
                placeholder="Company Name" 
                className="w-full rounded-xl border-slate-200 p-3.5 text-sm" 
               />
               <div className="grid gap-4 sm:grid-cols-2">
                 <input 
                  type="email" 
                  required 
                  value={rfqValues.email}
                  onChange={e => setRfqValues({...rfqValues, email: e.target.value})}
                  placeholder="Email" 
                  className="w-full rounded-xl border-slate-200 p-3.5 text-sm" 
                 />
                 <input 
                  type="tel" 
                  required 
                  value={rfqValues.phone}
                  onChange={e => setRfqValues({...rfqValues, phone: e.target.value})}
                  placeholder="Phone" 
                  className="w-full rounded-xl border-slate-200 p-3.5 text-sm" 
                 />
               </div>
               <textarea 
                rows={4} 
                required 
                value={rfqValues.requirement}
                onChange={e => setRfqValues({...rfqValues, requirement: e.target.value})}
                placeholder="Describe your machining requirement (Material, tolerances, qty...)" 
                className="w-full rounded-xl border-slate-200 p-3.5 text-sm" 
               />
               <button className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg hover:bg-blue-700">
                 Request Quotation
               </button>
               {rfqStatus && <p className="text-center text-xs font-bold text-emerald-600">{rfqStatus}</p>}
             </form>
           </div>
        </div>
      </section>
    </main>
  )
}

import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { machines } from '../data'
import { CheckCircle2, ChevronLeft, Cog, ShieldCheck, Zap } from 'lucide-react'

export default function MachineDetail() {
  const { id } = useParams()
  const machine = machines.find((m) => m.id === id)

  if (!machine) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h2 className="text-2xl font-bold">Machine Not Found</h2>
        <Link to="/" className="mt-4 text-blue-600 hover:underline">Return to Home</Link>
      </div>
    )
  }

  return (
    <main className="bg-white pb-24">
      {/* Header */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <Link to="/" className="inline-flex items-center text-sm font-semibold text-slate-400 hover:text-white transition gap-2">
            <ChevronLeft size={16} /> Back to Home
          </Link>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">Infrastructure Detail</p>
              <h1 className="mt-4 text-4xl font-bold md:text-5xl">{machine.name}</h1>
              <p className="mt-4 text-xl text-slate-400 font-medium">{machine.spec}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
             <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
               <img src={machine.image} alt={machine.name} className="w-full h-auto object-cover" />
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                   <Cog className="h-6 w-6 text-blue-600" />
                   <p className="mt-3 text-xs font-bold uppercase text-slate-500">Operation</p>
                   <p className="mt-1 font-bold">CNC Turning</p>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                   <ShieldCheck className="h-6 w-6 text-emerald-600" />
                   <p className="mt-3 text-xs font-bold uppercase text-slate-500">Tolerance</p>
                   <p className="mt-1 font-bold">Micron Level</p>
                </div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div>
               <h2 className="text-2xl font-bold text-slate-900">Machine Overview</h2>
               <p className="mt-4 text-slate-600 leading-relaxed text-lg">
                 {machine.desc}
               </p>
            </div>

            <div>
               <h2 className="text-2xl font-bold text-slate-900">Working Capability</h2>
               <p className="mt-4 text-slate-600 leading-relaxed">
                 {machine.capability}
               </p>
               <ul className="mt-8 space-y-4">
                 {[
                   'High repeatability and consistency',
                   'Optimized for large batch production',
                   'Rigorous in-process quality control',
                   'Maintenance schedules for zero downtime'
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                     <CheckCircle2 size={18} className="text-blue-600" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            <div className="rounded-3xl bg-blue-50 border border-blue-100 p-8 flex flex-col items-center text-center">
               <Zap className="h-10 w-10 text-blue-600 mb-4" />
               <h3 className="text-xl font-bold text-slate-900">Need parts from this machine?</h3>
               <p className="mt-2 text-sm text-slate-600">Our engineering team can evaluate your drawing for production on this machine center.</p>
               <Link 
                to="/#contact"
                className="mt-6 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg hover:bg-blue-700"
               >
                 Request RFQ Now
               </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { products } from '../data'
import { ChevronLeft, Layers, Target, Wrench, CheckCircle2, Settings } from 'lucide-react'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <Link to="/" className="mt-4 text-blue-600 hover:underline">Return to Home</Link>
      </div>
    )
  }

  return (
    <main className="bg-white pb-24">
      {/* Header */}
      <section className="bg-blue-600 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <Link to="/" className="inline-flex items-center text-sm font-semibold text-blue-100 hover:text-white transition gap-2">
            <ChevronLeft size={16} /> Back to Capabilities
          </Link>
          <div className="mt-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Component Detail</p>
            <h1 className="mt-4 text-4xl font-bold md:text-5xl">{product.title}</h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
             <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
               <img src={product.image} alt={product.title} className="w-full h-auto object-cover" />
             </div>
             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                   <Target className="h-6 w-6 text-blue-600" />
                   <p className="mt-3 text-xs font-bold uppercase text-slate-500 tracking-wider">Quality Focus</p>
                   <p className="mt-1 font-bold text-slate-900">High Precision</p>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                   <Layers className="h-6 w-6 text-blue-600" />
                   <p className="mt-3 text-xs font-bold uppercase text-slate-500 tracking-wider">Production</p>
                   <p className="mt-1 font-bold text-slate-900">Batch &amp; Bulk</p>
                </div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
               <h2 className="text-2xl font-bold text-slate-900">Component Overview</h2>
               <p className="mt-6 text-slate-600 leading-relaxed text-lg">
                 {product.desc}
               </p>
            </div>

            <div className="rounded-3xl bg-slate-50 p-8 border border-slate-100">
               <div className="flex items-center gap-3 mb-6">
                  <Settings className="h-6 w-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-900">Technical Specifications</h3>
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                     <span className="text-slate-500 text-sm">Material Support</span>
                     <span className="text-slate-900 text-sm font-bold">Standard &amp; Alloy Steels</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                     <span className="text-slate-500 text-sm">Tolerance Range</span>
                     <span className="text-slate-900 text-sm font-bold">± 0.010 mm</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                     <span className="text-slate-500 text-sm">Finish Quality</span>
                     <span className="text-slate-900 text-sm font-bold">RA 0.4 - RA 0.8</span>
                  </div>
               </div>
            </div>

            <div>
               <h2 className="text-2xl font-bold text-slate-900">Typical Applications</h2>
               <p className="mt-4 text-slate-600 leading-relaxed">
                 {product.apps}
               </p>
               <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                 {[
                   'Automotive Assemblies',
                   'Critical Valve Systems',
                   'Hydraulic Fittings',
                   'Drivetrain Components'
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                     <CheckCircle2 size={18} className="text-blue-600" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            <div className="rounded-3xl bg-slate-900 p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-4">
                  <Wrench className="h-10 w-10 text-blue-400" />
                  <div>
                    <h3 className="text-xl font-bold">Interested in a quote?</h3>
                    <p className="text-sm text-slate-400">Mention "{product.title}" in your inquiry.</p>
                  </div>
               </div>
               <Link 
                to="/#contact"
                className="w-full md:w-auto rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg hover:bg-blue-500 text-center"
               >
                 Inquire Now
               </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

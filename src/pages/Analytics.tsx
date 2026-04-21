import { motion } from 'framer-motion'
import { BarChart3, PieChart, TrendingUp, Users, Factory, Gauge } from 'lucide-react'

export default function Analytics() {
  const stats = [
    { label: 'Industries Served', value: '12+', icon: Factory },
    { label: 'Precision Accuracy', value: '±0.01mm', icon: Gauge },
    { label: 'Annual Throughput', value: '1M+ Parts', icon: TrendingUp },
    { label: 'Active OEM Clients', value: '45+', icon: Users },
  ]

  const sectorDistribution = [
    { name: 'Automotive', percentage: '45%' },
    { name: 'Oil & Gas', percentage: '25%' },
    { name: 'Industrial Machinery', percentage: '20%' },
    { name: 'Defence & Aero', percentage: '10%' },
  ]

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white mb-6">
            <BarChart3 size={24} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-200">Data-Driven Excellence</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Insights & Analytics</h1>
          <p className="mt-6 mx-auto max-w-2xl text-blue-100 text-lg">
            A transparent view into our production capabilities, market reach, and technical commitment to zero-defect manufacturing.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-3xl bg-white p-8 shadow-sm border border-slate-100 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <stat.icon size={24} />
                </div>
                <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Sector Distribution Card */}
            <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-8">
                <PieChart className="text-blue-600" />
                <h3 className="text-xl font-bold text-slate-900">Sector Distribution</h3>
              </div>
              <div className="space-y-6">
                {sectorDistribution.map((sector, i) => (
                  <div key={i}>
                    <div className="mb-2 flex justify-between text-sm font-bold">
                       <span className="text-slate-700">{sector.name}</span>
                       <span className="text-blue-600">{sector.percentage}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                       <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: sector.percentage }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full rounded-full bg-blue-600" 
                       />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Production Highlights Card */}
            <div className="rounded-3xl bg-slate-900 p-8 shadow-sm text-white">
              <div className="flex items-center gap-3 mb-8">
                <TrendingUp className="text-blue-400" />
                <h3 className="text-xl font-bold">Production Efficiency</h3>
              </div>
              <div className="space-y-6">
                 <p className="text-slate-400 leading-relaxed text-sm">
                   Our workshop operates on a lean manufacturing model, optimizing tool-paths and cycle times to ensure maximum output with zero compromise on micron-level tolerances.
                 </p>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
                       <p className="text-2xl font-bold">99.8%</p>
                       <p className="text-[10px] uppercase font-bold text-slate-500">First Pass Yield</p>
                    </div>
                    <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
                       <p className="text-2xl font-bold">24/7</p>
                       <p className="text-[10px] uppercase font-bold text-slate-500">Operational Capacity</p>
                    </div>
                 </div>
                 <div className="pt-6 border-t border-white/10">
                    <p className="text-xs italic text-slate-500">"Data collected across Q1-Q4 2023 manufacturing cycles."</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Vision Section */}
          <div className="mt-20 flex flex-col items-center text-center">
             <div className="h-20 w-px bg-gradient-to-b from-blue-600/0 to-blue-600" />
             <div className="mt-8 max-w-2xl">
                <h3 className="text-3xl font-bold text-slate-900">Moving Toward Industry 4.0</h3>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  We are continuously investing in cloud-connected machine monitoring and AI-driven quality inspection to further increase precision and reduce lead times for our global clients.
                </p>
             </div>
          </div>
        </div>
      </section>
    </main>
  )
}

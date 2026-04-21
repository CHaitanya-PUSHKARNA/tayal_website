import { ShieldCheck, Award, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CertificationSection() {
  const certifications = [
    {
      title: 'ISO 9001:2015',
      org: 'Quality Management System',
      icon: ShieldCheck,
      desc: 'Certified for consistent quality and precision in CNC machining and turning.',
      color: 'bg-blue-50 text-blue-700 border-blue-100'
    },
    {
      title: 'IATF 16949',
      org: 'Automotive Quality Standard',
      icon: Award,
      desc: 'Ensuring rigorous standards for automotive tier suppliers and OEMs.',
      color: 'bg-indigo-50 text-indigo-700 border-indigo-100'
    },
    {
      title: 'ZED Gold',
      org: 'Zero Defect Zero Effect',
      icon: CheckCircle2,
      desc: 'Committed to zero-defect manufacturing and environmentally sustainable practices.',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100'
    }
  ]

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Established Trust</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">Certified for Precision & Quality</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              whileHover={{ y: -5 }}
              className={`rounded-3xl border p-8 shadow-sm transition-shadow hover:shadow-xl ${cert.color}`}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                <cert.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold">{cert.title}</h3>
              <p className="mt-1 text-sm font-semibold opacity-80">{cert.org}</p>
              <p className="mt-4 text-sm leading-relaxed opacity-90">{cert.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                Verified Certification
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

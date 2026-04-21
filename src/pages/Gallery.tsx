import { motion } from 'framer-motion'
import { Image as ImageIcon, Maximize2, Camera } from 'lucide-react'

export default function Gallery() {
  const images = [
    { src: '/images/hero.jpg', title: 'Main Shop Floor', category: 'Infrastructure' },
    { src: '/images/factory.jpg', title: 'Quality Control Lab', category: 'QA' },
    { src: '/images/parts.jpg', title: 'Finished Bearing Cups', category: 'Products' },
    { src: '/images/industry-automotive.jpg', title: 'Automotive Batch', category: 'Products' },
    { src: '/images/industry-oil-gas.jpg', title: 'High-Pressure Components', category: 'Products' },
    { src: '/images/industry-defence.jpg', title: 'Defence Prototypes', category: 'Products' },
    { src: '/images/industry-machinery.jpg', title: 'Industrial Gear Parts', category: 'Products' },
    { src: '/images/hero.jpg', title: 'CNC Lathe Operation', category: 'Machines' },
  ]

  return (
    <main className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-400 mb-6">
            <Camera size={24} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Visual Portfolio</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Facility Gallery</h1>
          <p className="mt-6 mx-auto max-w-2xl text-slate-400 text-lg">
            A visual overview of our precision machining capabilities, state-of-the-art infrastructure, and high-quality finished components.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-slate-100 aspect-[4/3] cursor-pointer"
              >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                     <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2">{img.category}</p>
                     <h3 className="text-lg font-bold text-white">{img.title}</h3>
                     <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur text-white">
                        <Maximize2 size={16} />
                     </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 flex flex-col items-center text-center">
             <ImageIcon className="h-12 w-12 text-slate-200 mb-4" />
             <h3 className="text-2xl font-bold text-slate-900">Want to see our facility in person?</h3>
             <p className="mt-2 text-slate-600 max-w-md">We welcome quality audits and factory visits for potential industrial partnerships.</p>
             <button 
              onClick={() => window.location.href = '/#factory-visit'}
              className="mt-8 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg hover:bg-blue-500 transition"
             >
               Schedule a Visit
             </button>
          </div>
        </div>
      </section>
    </main>
  )
}

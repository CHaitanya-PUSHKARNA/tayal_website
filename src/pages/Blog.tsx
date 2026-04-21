import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { blogPosts } from '../data'
import { Calendar, ChevronRight, Newspaper, User } from 'lucide-react'

export default function Blog() {
  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-400 mb-6">
            <Newspaper size={24} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Insights & Expertise</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Industry Blog</h1>
          <p className="mt-6 mx-auto max-w-2xl text-slate-400 text-lg">
            Stay updated with the latest trends in CNC machining, precision engineering, and industrial manufacturing excellence.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <motion.article
                key={post.id}
                whileHover={{ y: -8 }}
                className="overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-100 transition-all hover:shadow-xl"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform hover:scale-110" />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-4">
                    <span>{post.category}</span>
                    <span className="h-1 w-1 rounded-full bg-slate-300" />
                    <span className="flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 leading-tight">
                    {post.title}
                  </h2>
                  <p className="mt-4 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between pt-6 border-t border-slate-50">
                    <div className="flex items-center gap-2">
                       <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                          <User size={14} />
                       </div>
                       <span className="text-xs font-bold text-slate-500">S.L.E Team</span>
                    </div>
                    <button className="text-sm font-bold text-blue-600 hover:text-blue-700 transition flex items-center gap-1 group">
                      Read Full Article <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Newsletter / Call to Action */}
          <div className="mt-20 rounded-3xl bg-blue-600 p-10 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Newspaper size={120} />
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold">Want more industry insights?</h3>
              <p className="mt-2 text-blue-100">Subscribe to our newsletter for technical whitepapers and shop floor updates.</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                 <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="flex-1 rounded-xl border-none px-5 py-3 text-sm text-slate-900 focus:ring-2 focus:ring-blue-400" 
                 />
                 <button className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold shadow-lg hover:bg-slate-800 transition">
                   Subscribe
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

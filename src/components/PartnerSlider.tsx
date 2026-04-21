import { partners } from '../data'

export default function PartnerSlider() {
  return (
    <div className="bg-white border-y border-slate-100 py-10 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 mb-6">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Trusted by Global Partners & OEMs</p>
      </div>
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee flex whitespace-nowrap items-center py-4">
          {[...partners, ...partners].map((partner, index) => (
            <div key={index} className="mx-8 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
              <img src={partner.logo} alt={partner.name} className="h-10 w-auto object-contain md:h-12" />
              <span className="ml-3 text-sm font-semibold text-slate-400">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

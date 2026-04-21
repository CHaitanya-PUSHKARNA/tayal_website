import { MessageCircle, Rocket } from 'lucide-react'
import { motion } from 'framer-motion'

export default function FloatingActions() {
  const whatsappNumber = '918887373451'
  const message = encodeURIComponent("Hello, I would like to discuss a machining requirement with Shri Laxmi Enterprises.")
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  const handleRFQClick = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = '/#contact'
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-colors hover:bg-green-600 sm:h-14 sm:w-14"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      </motion.a>

      {/* RFQ Guidance Button */}
      <motion.button
        onClick={handleRFQClick}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-colors hover:bg-blue-700 sm:h-14 sm:w-14"
        aria-label="Get a Quote"
      >
        <Rocket className="h-6 w-6 sm:h-7 sm:w-7" />
      </motion.button>
    </div>
  )
}

import { motion } from 'framer-motion'

export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="py-20 md:py-24 page-hero relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-brand-green-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">{eyebrow}</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{title}</h1>
          {children && <div className="text-gray-400 text-lg max-w-2xl space-y-2">{children}</div>}
        </motion.div>
      </div>
    </section>
  )
}

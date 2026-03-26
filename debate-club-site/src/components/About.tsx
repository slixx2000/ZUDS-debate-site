import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#fdfdfc] border-t border-[#111]/10">
      <div className="container mx-auto px-8 md:px-12 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#111]/50 mb-4 font-medium">Article 02</span>
            <h2 className="text-4xl md:text-5xl font-heading font-medium text-[#111] tracking-tight">Purpose & <span className="italic font-light">Objectives</span></h2>
          </div>
          <p className="max-w-md text-sm text-[#111]/60 leading-relaxed font-sans">
            As outlined in the official ZUDS Constitution, we are dedicated to fostering critical dialogue and shaping the next generation of intellectual leaders.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="flex flex-col gap-12"
          >
            <div>
              <h3 className="text-xl font-heading font-medium text-[#111] mb-4">I. Intellectual Discourse</h3>
              <p className="text-[#111]/70 leading-relaxed text-sm">
                To provide a rigid, disciplined platform for intellectual discourse on various topics of academic, social, and economic interest, challenging conventional assumptions.
              </p>
            </div>
            
            <div className="w-8 h-[1px] bg-[#111]/10" />
            
            <div>
              <h3 className="text-xl font-heading font-medium text-[#111] mb-4">II. Critical Thinking</h3>
              <p className="text-[#111]/70 leading-relaxed text-sm">
                To rigorously enhance the critical thinking, analytical reasoning, and extemporaneous speaking skills among all participating members of the society.
              </p>
            </div>
            
            <div className="w-8 h-[1px] bg-[#111]/10" />

            <div>
              <h3 className="text-xl font-heading font-medium text-[#111] mb-4">III. Competitive Representation</h3>
              <p className="text-[#111]/70 leading-relaxed text-sm">
                To honorably represent ZCAS University in elite intercollegiate debate competitions, public forums, and national reasoning challenges.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="w-full aspect-[4/5] bg-[#111]/5 border border-[#111]/10 flex items-center justify-center relative overflow-hidden group"
          >
            {/* Image Placeholder */}
            <div className="absolute inset-0 bg-[#fdfcfb]/40 mix-blend-overlay z-10" />
            
            {/* When integrating real images, replace the img src below */}
            <img 
              src="https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=2662&auto=format&fit=crop" 
              alt="Students engaging in debate" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply filter grayscale transition-transform duration-1000 group-hover:scale-105"
            />
            
            <span className="relative z-20 text-[10px] uppercase tracking-[0.2em] font-medium text-[#111] bg-[#fdfcfb] px-4 py-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              [ Institutional Photography Placeholder ]
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#fdfdfc]">
      <div className="container mx-auto px-8 md:px-12 relative z-10 flex flex-col items-center justify-center h-full mt-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center w-full max-w-5xl mx-auto"
        >
          <span className="block text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#111]/50 mb-8 md:mb-12 font-medium">
            ZCAS University Debate Society
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-heading font-medium text-[#111] leading-[1.05] tracking-tight mb-8 md:mb-12">
            Building Critical <br className="hidden sm:block" />
            <span className="italic font-light">Thinkers.</span> Shaping <br className="hidden sm:block" />
            Future <span className="italic font-light">Leaders.</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-center justify-between mt-16 md:mt-24 pt-12 border-t border-[#111]/10 gap-8">
            <p className="text-sm md:text-base text-[#111]/70 max-w-md text-left font-sans leading-relaxed">
              A student-led platform dedicated to developing critical reasoning, persuasive communication, and intellectual confidence through structured debate and discourse.
            </p>
            
            <div className="flex items-center gap-6 shrink-0 w-full md:w-auto">
              <a href="#about" className="text-xs uppercase tracking-[0.15em] font-medium text-[#111]/60 hover:text-[#111] transition-colors">
                Discover
              </a>
              <a href="#join" className="group flex items-center justify-center w-32 h-32 rounded-full border border-[#111] text-[#111] text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-[#111] hover:text-[#fdfcfb] transition-colors duration-500">
                Join Us
              </a>
            </div>
          </div>
        </motion.div>

      </div>
      
      {/* Decorative vertical line */}
      <motion.div 
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-[#111]/20 hidden md:block origin-bottom"
      />
    </section>
  )
}

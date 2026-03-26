import { motion } from 'framer-motion'

export default function WhyJoin() {
  const principles = [
    {
      title: "Respect & Inclusivity",
      desc: "Treating every member with dignity, regardless of race, gender identity, discipline, or background."
    },
    {
      title: "Constructive Resolution",
      desc: "Addressing conflicts directly and professionally, seeking resolution through open dialogue and mutual understanding."
    },
    {
      title: "Correct Language",
      desc: "Using terminology that is respectful, inclusive, and considerate, avoiding stereotypes or derogatory phrasing."
    },
    {
      title: "Ethical Accountability",
      desc: "Fostering a safe environment completely devoid of harassment or unwanted advances, with strict compliance to the disciplinary code."
    }
  ]

  return (
    <section id="why-join" className="py-24 md:py-32 bg-[#fdfdfc] border-b border-[#111]/10">
      <div className="container mx-auto px-8 md:px-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-4/12"
          >
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#111]/50 mb-4 font-medium">Code of Conduct</span>
            <h2 className="text-4xl md:text-5xl font-heading font-medium text-[#111] mb-8 tracking-tight">Our Core <span className="italic font-light">Values</span></h2>
            <div className="w-full h-[1px] bg-[#111]/20 mb-8" />
            <p className="text-xl md:text-2xl font-heading text-[#111]/80 italic font-light leading-relaxed">
              "We foster a safe, inclusive, and highly respectful environment for all participating members."
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:w-4/12 flex flex-col gap-10 pt-2"
          >
            {principles.map((principle, index) => (
              <div key={index} className="flex gap-6 items-start">
                <span className="text-[10px] uppercase tracking-widest text-[#111]/40 mt-1">0{index + 1}</span>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#111] mb-2">{principle.title}</h4>
                  <p className="text-[#111]/60 text-sm leading-relaxed">{principle.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="lg:w-4/12 relative aspect-[3/4] w-full mt-8 lg:mt-0"
          >
             {/* General Value Placeholder */}
             <div className="absolute inset-0 bg-[#fdfcfb]/40 mix-blend-overlay z-10" />
            <img 
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=2671" 
              alt="Professional interaction" 
              className="absolute inset-0 w-full h-full object-cover filter grayscale opacity-90"
            />
            <div className="absolute bottom-6 left-6 right-6 z-20 bg-[#fdfcfb] px-6 py-4 flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#111] mb-1">
                [ Values Photography Placeholder ]
              </span>
              <span className="text-xs text-[#111]/50 font-sans italic">Replace prior to launch</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

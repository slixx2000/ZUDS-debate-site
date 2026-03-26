import { motion } from 'framer-motion'

export default function WhatWeDo() {
  const committees = [
    {
      title: "Research & Writing",
      description: "Responsible for crafting motion briefs, collating debate evidence, and compiling resources for public speaking and rhetoric development."
    },
    {
      title: "Marketing & Publicity",
      description: "Directs all external communications, society branding, social media amplification, and event visibility."
    },
    {
      title: "Logistics & Projects",
      description: "Manages venue coordination, external event planning, and the physical execution of large-scale public forums."
    },
    {
      title: "Administration",
      description: "Functions as the bureaucratic spine, handling task tracking, historical archiving, member rosters, and official correspondence."
    }
  ]

  return (
    <section id="what-we-do" className="py-24 md:py-32 bg-[#111] text-[#fdfcfb]">
      <div className="container mx-auto px-8 md:px-12 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 md:mb-32 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#fdfcfb]/50 mb-4 font-medium">Article 04</span>
            <h2 className="text-4xl md:text-6xl font-heading font-medium tracking-tight">Society <span className="italic font-light">Structure</span></h2>
          </div>
          <p className="max-w-xs text-sm text-[#fdfcfb]/60 leading-relaxed font-sans">
            Operations are functionally divided into four standing committees, ensuring precise and effective administrative governance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-[#fdfcfb]/20">
          {committees.map((committee, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.15 }}
              className="p-8 md:p-12 border-b lg:border-b-0 md:border-r border-[#fdfcfb]/20 lg:last:border-r-0 flex flex-col group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 filter grayscale mix-blend-screen transition-transform duration-[1.5s] group-hover:scale-125 origin-top-right">
                {/* Image Placeholder specific to each committee */}
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + index * 100000}?auto=format&fit=crop&w=400&q=80`} 
                  alt="Decorative placeholder" 
                  className="w-full h-full object-cover rounded-bl-full"
                />
              </div>

              <span className="text-[10px] font-mono tracking-widest text-[#fdfcfb]/40 mb-12">0{index + 1}</span>
              <h4 className="text-xl md:text-2xl font-heading font-medium mb-4 group-hover:italic transition-all duration-500 relative z-10">{committee.title}</h4>
              <p className="text-sm text-[#fdfcfb]/60 leading-relaxed mb-8 relative z-10 font-sans">
                {committee.description}
              </p>
              <div className="mt-auto self-start w-8 h-[1px] bg-[#fdfcfb]/20 group-hover:w-full group-hover:bg-[#fdfcfb]/70 transition-all duration-700 relative z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#fdfcfb] pt-24 pb-12">
      <div className="container mx-auto px-8 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
          
          <div>
            <h4 className="font-heading text-xl md:text-2xl text-[#111] mb-2">Z.U.D.S.</h4>
            <p className="text-xs uppercase tracking-[0.1em] text-[#111]/50">ZCAS University Debate Society</p>
          </div>
          
          <div className="flex flex-col md:items-end gap-4 text-xs uppercase tracking-[0.1em] text-[#111]/70">
            <div>
              <span className="text-[#111]/40 mr-2">Academic Year</span>
              <span>2025 / 2026</span>
            </div>
            <div>
              <span className="text-[#111]/40 mr-2">Contact</span>
              <a href="mailto:debatesociety@zcas.edu.zm" className="hover:text-[#111] transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[1px] after:bg-[#111] after:scale-x-0 hover:after:scale-x-100 after:transition-transform">
                debatesociety@zcas.edu.zm
              </a>
            </div>
          </div>
        </div>
        
        <div className="w-full h-[1px] bg-[#111]/10 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-[#111]/40">
          <p>© MMXV ZCAS University Debate Society.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#111] transition-colors">Digital Constitution</a>
            <a href="#" className="hover:text-[#111] transition-colors">Code of Conduct</a>
            <a href="/admin" className="hover:text-[#111] transition-colors">Auth Portal</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

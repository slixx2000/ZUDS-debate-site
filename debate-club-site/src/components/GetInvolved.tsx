import { useState } from 'react'
import { supabase } from '../lib/supabase'

type FormStep = 'form' | 'submitting' | 'success' | 'error'

export default function GetInvolved() {
  const [step, setStep] = useState<FormStep>('form')
  const [errorMsg, setErrorMsg] = useState('')

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [studentId, setStudentId] = useState('')
  const [faculty, setFaculty] = useState('')
  const [yearOfStudy, setYearOfStudy] = useState('')
  const [phone, setPhone] = useState('')
  const [intent, setIntent] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStep('submitting')
    setErrorMsg('')

    try {
      // Pass ALL profile fields as metadata — the SECURITY DEFINER trigger
      // picks these up and inserts the profile row, bypassing RLS.
      const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: `${firstName} ${lastName}`,
            student_id: studentId,
            phone: phone || null,
            year_of_study: yearOfStudy || null,
            faculty: faculty || null,
          }
        }
      })

      if (authError) throw authError

      setStep('success')
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred.')
      setStep('error')
    }
  }

  if (step === 'success') {
    return (
      <section id="join" className="py-24 md:py-32 bg-[#111] text-[#fdfcfb]">
        <div className="container mx-auto px-8 md:px-12 max-w-7xl flex flex-col items-center justify-center text-center min-h-[40vh]">
          <h2 className="text-4xl md:text-6xl font-heading font-medium tracking-tight mb-6">
            Application <span className="italic font-light">Received.</span>
          </h2>
          <p className="text-[#fdfcfb]/60 max-w-md leading-relaxed text-sm">
            Your interest has been formally recorded. Our administration committee will review your application and you will be notified upon approval. Once approved, you may sign in using your registered credentials.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="join" className="py-24 md:py-32 bg-[#111] text-[#fdfcfb]">
      <div className="container mx-auto px-8 md:px-12 max-w-7xl">

        <div className="flex flex-col md:flex-row gap-16 lg:gap-32">
          <div className="md:w-5/12 flex flex-col pt-4">
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#fdfcfb]/50 mb-4 font-medium">Chapter IV</span>
            <h2 className="text-4xl md:text-6xl font-heading font-medium tracking-tight mb-8">Apply for <br className="hidden md:block" /><span className="italic font-light">Membership</span></h2>
            <p className="text-lg text-[#fdfcfb]/80 font-light leading-relaxed mb-4">
              Complete the formal record below to submit your membership application to the ZCAS University Debate Society.
            </p>
            <p className="text-sm text-[#fdfcfb]/50 leading-relaxed">
              Applications are reviewed by the administration committee. Upon approval, you will be able to sign in using your registered credentials.
            </p>
          </div>

          <div className="md:w-7/12">
            {step === 'error' && (
              <div className="mb-8 p-4 border border-red-500/30 bg-red-500/10 text-red-400 text-sm rounded">
                {errorMsg}. <button onClick={() => setStep('form')} className="underline hover:no-underline">Try again.</button>
              </div>
            )}
            <form className="space-y-10" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="group relative">
                  <input required type="text" id="firstName" value={firstName} onChange={e => setFirstName(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" />
                  <label htmlFor="firstName" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">First Name</label>
                </div>
                <div className="group relative">
                  <input required type="text" id="lastName" value={lastName} onChange={e => setLastName(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" />
                  <label htmlFor="lastName" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Last Name</label>
                </div>
              </div>

              <div className="group relative">
                <input required type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" />
                <label htmlFor="email" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Student Email Address</label>
              </div>

              <div className="group relative">
                <input required type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" minLength={8} />
                <label htmlFor="password" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Create Password (min. 8 characters)</label>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="group relative">
                  <input required type="text" id="studentId" value={studentId} onChange={e => setStudentId(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" />
                  <label htmlFor="studentId" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Student ID</label>
                </div>
                <div className="group relative">
                  <input type="text" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" />
                  <label htmlFor="phone" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Phone (Optional)</label>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="group relative">
                  <input type="text" id="faculty" value={faculty} onChange={e => setFaculty(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" />
                  <label htmlFor="faculty" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">School / Faculty</label>
                </div>
                <div className="group relative">
                  <input type="text" id="year" value={yearOfStudy} onChange={e => setYearOfStudy(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none peer transition-colors" />
                  <label htmlFor="year" className="absolute left-0 top-3 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Year of Study</label>
                </div>
              </div>

              <div className="group relative pt-4">
                <textarea id="intent" rows={1} value={intent} onChange={e => setIntent(e.target.value)} className="w-full bg-transparent border-b border-[#fdfcfb]/30 py-3 text-[#fdfcfb] focus:border-[#fdfcfb] outline-none resize-none peer transition-colors"></textarea>
                <label htmlFor="intent" className="absolute left-0 top-7 text-[#fdfcfb]/50 text-sm cursor-text transition-all peer-focus:-top-0 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-0 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Intent / Brief Statement (Optional)</label>
              </div>

              <button type="submit" disabled={step === 'submitting'} className="group flex items-center gap-6 mt-8 disabled:opacity-50">
                <span className="text-xs uppercase tracking-[0.2em] font-medium transition-colors group-hover:text-[#fdfcfb]/80">
                  {step === 'submitting' ? 'Submitting...' : 'Submit Application'}
                </span>
                <span className="w-12 h-[1px] bg-[#fdfcfb] group-hover:w-16 transition-all duration-300" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

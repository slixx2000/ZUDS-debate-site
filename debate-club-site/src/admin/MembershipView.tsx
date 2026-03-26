import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthProvider'
import { CheckCircle, XCircle, Clock } from 'lucide-react'

interface Member {
  id: string
  full_name: string
  student_id: string
  email: string
  faculty: string | null
  year_of_study: string | null
  role: string
  status: string
  created_at: string
}

export default function MembershipView() {
  const [tab, setTab] = useState<'pending' | 'active'>('pending')
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const { isAdmin } = useAuth()

  const fetchMembers = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('status', tab)
      .order('created_at', { ascending: false })
    setMembers((data as Member[]) || [])
    setLoading(false)
  }

  useEffect(() => { fetchMembers() }, [tab])

  const updateStatus = async (id: string, status: 'active' | 'rejected') => {
    await supabase.from('profiles').update({ status }).eq('id', id)
    fetchMembers()
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-heading font-medium text-[#111] mb-1">Membership</h1>
        <p className="text-sm text-[#111]/50">Manage member applications and the active roster.</p>
      </div>

      <div className="flex gap-1 mb-6 bg-[#111]/5 p-1 rounded-lg w-fit">
        {(['pending', 'active'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-md text-xs uppercase tracking-widest font-medium transition-colors ${
              tab === t ? 'bg-white text-[#111] shadow-sm' : 'text-[#111]/50 hover:text-[#111]'
            }`}
          >
            {t === 'pending' ? 'Pending Applications' : 'Active Roster'}
          </button>
        ))}
      </div>

      <div className="bg-white border border-[#111]/5 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-sm text-[#111]/40 tracking-widest uppercase">Loading...</div>
        ) : members.length === 0 ? (
          <div className="p-12 text-center">
            <Clock className="w-8 h-8 text-[#111]/20 mx-auto mb-3" />
            <p className="text-sm text-[#111]/40">No {tab} members found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#111]/2 font-medium border-b border-[#111]/5">
                <tr className="text-[10px] uppercase tracking-widest text-[#111]/40">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Student ID</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Faculty</th>
                  <th className="px-6 py-4">Year</th>
                  <th className="px-6 py-4">Applied</th>
                  {tab === 'pending' && isAdmin && <th className="px-6 py-4">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111]/5">
                {members.map(member => (
                  <tr key={member.id} className="hover:bg-[#111]/2 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#111]">{member.full_name}</td>
                    <td className="px-6 py-4 text-[#111]/60">{member.student_id}</td>
                    <td className="px-6 py-4 text-[#111]/60">{member.email}</td>
                    <td className="px-6 py-4 text-[#111]/60">{member.faculty || '—'}</td>
                    <td className="px-6 py-4 text-[#111]/60">{member.year_of_study || '—'}</td>
                    <td className="px-6 py-4 text-[#111]/40 text-xs">{new Date(member.created_at).toLocaleDateString()}</td>
                    {tab === 'pending' && isAdmin && (
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateStatus(member.id, 'active')}
                            className="flex items-center gap-1 px-3 py-1.5 rounded bg-emerald-50 text-emerald-700 text-xs hover:bg-emerald-100 transition-colors"
                          >
                            <CheckCircle className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => updateStatus(member.id, 'rejected')}
                            className="flex items-center gap-1 px-3 py-1.5 rounded bg-red-50 text-red-600 text-xs hover:bg-red-100 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

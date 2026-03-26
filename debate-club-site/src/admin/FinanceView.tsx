import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthProvider'
import { ArrowUpRight, ArrowDownRight, Plus, Wallet } from 'lucide-react'

interface Transaction {
  id: string
  type: 'income' | 'expenditure'
  category: string
  amount: number
  description: string | null
  transaction_date: string
}

export default function FinanceView() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const { isAdmin } = useAuth()

  // New transaction form state
  const [form, setForm] = useState({ type: 'income', category: '', amount: '', description: '', transaction_date: '' })

  const fetchTransactions = async () => {
    setLoading(true)
    const { data } = await supabase.from('finances').select('*').order('transaction_date', { ascending: false })
    setTransactions((data as Transaction[]) || [])
    setLoading(false)
  }

  useEffect(() => { fetchTransactions() }, [])

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
  const totalExpenses = transactions.filter(t => t.type === 'expenditure').reduce((s, t) => s + Number(t.amount), 0)
  const balance = totalIncome - totalExpenses

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    await supabase.from('finances').insert({
      type: form.type,
      category: form.category,
      amount: parseFloat(form.amount),
      description: form.description || null,
      transaction_date: form.transaction_date,
    })
    setShowForm(false)
    setForm({ type: 'income', category: '', amount: '', description: '', transaction_date: '' })
    fetchTransactions()
  }

  const stats = [
    { label: 'Balance', value: `K ${balance.toLocaleString('en-ZM', { minimumFractionDigits: 2 })}`, icon: <Wallet className="w-5 h-5" /> },
    { label: 'Total Income', value: `K ${totalIncome.toLocaleString('en-ZM', { minimumFractionDigits: 2 })}`, icon: <ArrowUpRight className="w-5 h-5 text-emerald-600" /> },
    { label: 'Total Expenses', value: `K ${totalExpenses.toLocaleString('en-ZM', { minimumFractionDigits: 2 })}`, icon: <ArrowDownRight className="w-5 h-5 text-red-500" /> },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-heading font-medium text-[#111] mb-1">Finances</h1>
          <p className="text-sm text-[#111]/50">Live financial summary — updated in real time.</p>
        </div>
        {isAdmin && (
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-5 py-2.5 bg-[#111] text-white text-xs uppercase tracking-widest rounded hover:opacity-80 transition-opacity">
            <Plus className="w-4 h-4" /> Record
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        {stats.map(s => (
          <div key={s.label} className="bg-white border border-[#111]/5 rounded-xl p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] uppercase tracking-widest text-[#111]/40">{s.label}</span>
              {s.icon}
            </div>
            <p className="text-2xl font-heading font-medium text-[#111]">{s.value}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-white border border-[#111]/5 rounded-xl p-6 mb-8">
          <h3 className="text-sm font-medium text-[#111] mb-6">New Transaction</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <select required value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm text-[#111] outline-none focus:border-[#111]/30 bg-white">
              <option value="income">Income</option>
              <option value="expenditure">Expenditure</option>
            </select>
            <input required type="text" placeholder="Category (e.g. Contributions)" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#111]/30" />
            <input required type="number" step="0.01" placeholder="Amount (ZMW)" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#111]/30" />
            <input required type="date" value={form.transaction_date} onChange={e => setForm({...form, transaction_date: e.target.value})} className="border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#111]/30" />
            <input type="text" placeholder="Description (Optional)" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="md:col-span-2 border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#111]/30" />
          </div>
          <div className="flex gap-3 mt-4">
            <button type="submit" className="px-5 py-2.5 bg-[#111] text-white text-xs uppercase tracking-widest rounded hover:opacity-80 transition-opacity">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2.5 text-[#111]/50 text-xs uppercase tracking-widest rounded hover:bg-[#111]/5 transition-colors">Cancel</button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#111]/5 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-sm text-[#111]/40 tracking-widest uppercase">Loading...</div>
        ) : transactions.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#111]/40">No transactions recorded yet.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#111]/5">
              <tr className="text-[10px] uppercase tracking-widest text-[#111]/40">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111]/5">
              {transactions.map(t => (
                <tr key={t.id} className="hover:bg-[#111]/2 transition-colors">
                  <td className="px-6 py-4 text-[#111]/50 text-xs">{new Date(t.transaction_date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-[#111] font-medium">{t.category}</td>
                  <td className="px-6 py-4 text-[#111]/60">{t.description || '—'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded ${t.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                      {t.type === 'income' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {t.type}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-medium ${t.type === 'income' ? 'text-emerald-700' : 'text-red-600'}`}>
                    {t.type === 'income' ? '+' : '-'}K {Number(t.amount).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

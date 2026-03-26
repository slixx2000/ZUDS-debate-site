import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Plus, X } from 'lucide-react'

interface Task {
  id: string
  title: string
  description: string | null
  status: 'pending' | 'in_progress' | 'completed' | 'blocked'
  committee: string
  due_date: string | null
}

const COLUMNS: { key: Task['status']; label: string; color: string }[] = [
  { key: 'pending', label: 'To Do', color: 'bg-slate-100 text-slate-600' },
  { key: 'in_progress', label: 'In Progress', color: 'bg-blue-50 text-blue-600' },
  { key: 'completed', label: 'Done', color: 'bg-emerald-50 text-emerald-700' },
]

export default function TasksView() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', committee: 'administration', due_date: '' })

  const fetchTasks = async () => {
    setLoading(true)
    const { data } = await supabase.from('tasks').select('*').order('created_at', { ascending: false })
    setTasks((data as Task[]) || [])
    setLoading(false)
  }

  useEffect(() => { fetchTasks() }, [])

  const updateStatus = async (id: string, status: Task['status']) => {
    await supabase.from('tasks').update({ status }).eq('id', id)
    fetchTasks()
  }

  const deleteTask = async (id: string) => {
    await supabase.from('tasks').delete().eq('id', id)
    fetchTasks()
  }

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault()
    await supabase.from('tasks').insert({ ...form, status: 'pending' })
    setShowForm(false)
    setForm({ title: '', committee: 'administration', due_date: '' })
    fetchTasks()
  }

  const committees = ['executive', 'administration', 'logistics', 'research', 'marketing']

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-heading font-medium text-[#111] mb-1">Task Board</h1>
          <p className="text-sm text-[#111]/50">Live kanban board synchronized with the database.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-5 py-2.5 bg-[#111] text-white text-xs uppercase tracking-widest rounded hover:opacity-80 transition-opacity">
          <Plus className="w-4 h-4" /> Add Task
        </button>
      </div>

      {showForm && (
        <form onSubmit={addTask} className="bg-white border border-[#111]/5 rounded-xl p-6 mb-8">
          <h3 className="text-sm font-medium text-[#111] mb-4">New Task</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <input required type="text" placeholder="Task Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="md:col-span-3 border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#111]/30" />
            <select value={form.committee} onChange={e => setForm({...form, committee: e.target.value})} className="border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#111]/30 bg-white capitalize">
              {committees.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
            </select>
            <input type="date" value={form.due_date} onChange={e => setForm({...form, due_date: e.target.value})} className="border border-[#111]/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#111]/30" />
          </div>
          <div className="flex gap-3 mt-4">
            <button type="submit" className="px-5 py-2 bg-[#111] text-white text-xs uppercase tracking-widest rounded hover:opacity-80">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2 text-[#111]/50 text-xs uppercase tracking-widest rounded hover:bg-[#111]/5">Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="text-center py-12 text-sm text-[#111]/40 uppercase tracking-widest">Loading tasks...</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {COLUMNS.map(col => (
            <div key={col.key} className="flex flex-col gap-3">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs uppercase tracking-widest font-medium text-[#111]/60">{col.label}</h3>
                <span className="text-[10px] bg-[#111]/5 text-[#111]/50 px-2 py-0.5 rounded-full">
                  {tasks.filter(t => t.status === col.key).length}
                </span>
              </div>
              {tasks.filter(t => t.status === col.key).map(task => (
                <div key={task.id} className="bg-white border border-[#111]/5 rounded-xl p-4 group hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <p className="text-sm font-medium text-[#111] leading-snug">{task.title}</p>
                    <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#111]/20 hover:text-red-500">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-[#111]/40 capitalize">{task.committee}</span>
                    {task.due_date && <span className="text-[10px] text-[#111]/30">{new Date(task.due_date).toLocaleDateString()}</span>}
                  </div>
                  <div className="flex gap-1 mt-3 flex-wrap">
                    {COLUMNS.filter(c => c.key !== col.key).map(c => (
                      <button key={c.key} onClick={() => updateStatus(task.id, c.key)} className={`text-[10px] px-2 py-1 rounded ${c.color} hover:opacity-80 transition`}>
                        → {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {tasks.filter(t => t.status === col.key).length === 0 && (
                <div className="text-center py-8 border border-dashed border-[#111]/10 rounded-xl text-xs text-[#111]/30">
                  No tasks
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

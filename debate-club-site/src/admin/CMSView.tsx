import { useState } from 'react'
import { Edit3, FileText } from 'lucide-react'

export default function CMSView() {
  const [editingPage, setEditingPage] = useState<string | null>(null)
  
  const pages = [
    { id: 'home', name: 'Home / Hero Section', status: 'Published', lastEdited: '2 days ago' },
    { id: 'about', name: 'About Us', status: 'Published', lastEdited: '1 week ago' },
    { id: 'activities', name: 'What We Do', status: 'Draft', lastEdited: '2 hours ago' },
  ]

  if (editingPage) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center gap-4">
          <button onClick={() => setEditingPage(null)} className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white">
            &larr; Back to Pages
          </button>
        </div>
        <div>
          <h1 className="text-3xl font-heading font-bold dark:text-white">Editing: {pages.find(p => p.id === editingPage)?.name}</h1>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/50 shadow-sm p-6 space-y-6">
          <div className="flex gap-2 p-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700">
             {/* Mock Toolbar */}
             <button className="px-3 py-1 bg-white dark:bg-slate-700 rounded shadow-sm text-sm font-bold dark:text-white">B</button>
             <button className="px-3 py-1 text-sm italic dark:text-slate-300">I</button>
             <button className="px-3 py-1 text-sm underline dark:text-slate-300">U</button>
          </div>
          <textarea 
            className="w-full h-96 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 resize-none outline-none focus:ring-2 focus:ring-debate-blue dark:text-white"
            defaultValue="The ZCAS University Debate Society is an official student society that brings together students from across disciplines..."
          />
          <div className="flex justify-end gap-4">
            <button className="px-6 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              Save Draft
            </button>
            <button className="px-6 py-2 rounded-xl bg-debate-blue text-white font-medium shadow-md hover:bg-blue-600 transition-colors">
              Publish Changes
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-heading font-bold dark:text-white">Content Management</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Update the main website content without touching code.</p>
        </div>
        <button className="px-6 py-2 rounded-xl bg-debate-purple text-white font-bold shadow-md hover:opacity-90 transition-opacity">
          + New Announcement
        </button>
      </div>

      <div className="grid gap-4">
        {pages.map(page => (
          <div key={page.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm flex items-center justify-between group hover:border-debate-blue/50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
                <FileText className="w-6 h-6 text-slate-400" />
              </div>
              <div>
                <h4 className="font-bold dark:text-white text-lg">{page.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    page.status === 'Published' 
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                  }`}>
                    {page.status}
                  </span>
                  <span className="text-xs text-slate-400">Last edited {page.lastEdited}</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setEditingPage(page.id)}
              className="px-4 py-2 flex items-center gap-2 bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

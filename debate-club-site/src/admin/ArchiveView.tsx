import { Folder, File, Upload, Download, MoreVertical } from 'lucide-react'

export default function ArchiveView() {
  const folders = [
    { name: 'Meeting Minutes', items: 12 },
    { name: 'Election Records', items: 3 },
    { name: 'Disciplinary Records', items: 1 },
    { name: 'Constitutional Docs', items: 5 },
  ]

  const files = [
    { name: 'General_Meeting_Oct2025.pdf', size: '2.4 MB', date: 'Oct 15, 2025' },
    { name: 'Executive_Committee_Minutes_Sept.pdf', size: '1.1 MB', date: 'Sep 28, 2025' },
    { name: 'Budget_Proposal_2025.xlsx', size: '450 KB', date: 'Sep 10, 2025' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-heading font-bold dark:text-white">Document Archive</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Secure internal-only file storage.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-debate-blue text-white font-bold shadow-md hover:bg-blue-600 transition-colors">
          <Upload className="w-5 h-5" />
          Upload File
        </button>
      </div>

      <div>
        <h3 className="text-lg font-bold dark:text-white mb-6">Folders</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {folders.map(folder => (
            <div key={folder.name} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm hover:border-debate-blue/50 dark:hover:border-debate-blue/50 transition-colors cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-debate-blue mb-4 group-hover:scale-110 transition-transform">
                <Folder className="w-6 h-6 fill-current opacity-80" />
              </div>
              <h4 className="font-bold dark:text-white">{folder.name}</h4>
              <p className="text-sm text-slate-500 mt-1">{folder.items} items</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700/50 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700/50">
          <h3 className="font-bold dark:text-white text-lg">Recent Files</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
            <thead className="bg-slate-50 dark:bg-slate-900/50 font-medium border-b border-slate-100 dark:border-slate-700/50">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Date Modified</th>
                <th className="px-6 py-4">Size</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {files.map(file => (
                <tr key={file.name} className="hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <File className="w-5 h-5 text-slate-400" />
                    <span className="font-medium text-slate-900 dark:text-white">{file.name}</span>
                  </td>
                  <td className="px-6 py-4">{file.date}</td>
                  <td className="px-6 py-4">{file.size}</td>
                  <td className="px-6 py-4 flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-debate-blue transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

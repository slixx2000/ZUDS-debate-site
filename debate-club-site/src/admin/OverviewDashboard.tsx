import { Users, FileText, DollarSign, CheckSquare } from 'lucide-react'

export default function OverviewDashboard() {
  const stats = [
    { name: 'Total Members', value: '142', icon: <Users className="w-6 h-6 text-blue-500" />, change: '+12 this month' },
    { name: 'Pending Applications', value: '18', icon: <FileText className="w-6 h-6 text-amber-500" />, change: 'Needs review' },
    { name: 'Treasury Balance', value: 'K12,050', icon: <DollarSign className="w-6 h-6 text-emerald-500" />, change: '+K1,200 this week' },
    { name: 'Active Tasks', value: '24', icon: <CheckSquare className="w-6 h-6 text-purple-500" />, change: '8 due this week' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold dark:text-white">Welcome back, Admin</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Here is what's happening in ZUDS today.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
                {stat.icon}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.name}</p>
              <h3 className="text-2xl font-bold dark:text-white mt-1">{stat.value}</h3>
              <p className="text-xs font-medium text-slate-400 mt-2">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700/50 shadow-sm">
        <h3 className="text-lg font-bold dark:text-white mb-6">Recent Activity</h3>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-2 h-2 rounded-full bg-debate-blue mt-2" />
              <div>
                <p className="text-sm font-medium dark:text-white">New membership application from John Doe</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{i * 2} hours ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

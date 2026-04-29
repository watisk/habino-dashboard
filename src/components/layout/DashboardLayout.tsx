import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar — fixed height, no scroll */}
      <aside className="h-screen overflow-hidden shrink-0">
        <Sidebar />
      </aside>

      {/* Right panel — header fixed, content scrolls */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header sticks to top via sticky in its own component */}
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

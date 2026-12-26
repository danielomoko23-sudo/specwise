import { LayoutDashboard } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="bg-panel p-5 md:w-56">
      <p className="text-2xl font-bold">SpecWise</p>
      <nav className="mt-4">
        <p className="flex items-center gap-2 text-copper">
          <LayoutDashboard size={18} aria-hidden="true" />
          Dashboard
        </p>
      </nav>
    </aside>
  )
}
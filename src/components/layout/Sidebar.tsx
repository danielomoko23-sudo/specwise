import { LayoutDashboard, MessageSquare } from 'lucide-react'

const feedbackLink =
  'https://docs.google.com/forms/d/e/1FAIpQLSfVpiYqus5hVt4ckQvRem8KOwwJJM8mf4qomdUV9YmIZwIehQ/viewform'

export default function Sidebar() {
  return (
    <aside className="bg-panel p-5 md:w-56">
      <p className="text-2xl font-bold">SpecWise</p>
      <nav className="mt-4">
        <p className="flex items-center gap-2 text-copper">
          <LayoutDashboard size={18} aria-hidden="true" />
          Dashboard
        </p>
        <a
          href={feedbackLink}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex items-center gap-2 hover:text-copper"
        >
          <MessageSquare size={18} aria-hidden="true" />
          Give feedback
        </a>
      </nav>
    </aside>
  )
}
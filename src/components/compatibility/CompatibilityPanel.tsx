import { useState } from 'react'
import { Download, FileText } from 'lucide-react'
import software from '../../data/software.json'
import moreGames from '../../data/moreGames.json'
import categoryData from '../../data/categories.json'
import type { HardwareProfile } from '../../types/hardware'
import type { Software } from '../../types/software'
import { checkRequirements } from '../../utils/compatibility'
import { exportDocx, exportPdf } from '../../utils/lazyExport'
import UpgradeList from './UpgradeList'

const programs: Software[] = [...software, ...moreGames]
const categories: Record<string, string> = categoryData
const categoryOf = (id: string) => categories[id] ?? 'Other'
const categoryNames = ['All', ...new Set(programs.map((item) => categoryOf(item.id)))]

const buttonStyle =
  'flex cursor-pointer items-center gap-2 rounded bg-copper px-4 py-2 font-semibold text-board disabled:cursor-not-allowed disabled:opacity-50'

export default function CompatibilityPanel({ hardware }: { hardware: HardwareProfile }) {
  const [selectedId, setSelectedId] = useState('')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  // Typing searches every category. Otherwise the chosen category is shown.
  const words = search.trim().toLowerCase()
  const matches = programs.filter((item) =>
    words
      ? item.name.toLowerCase().includes(words)
      : category === 'All' || categoryOf(item.id) === category,
  )
  const program = matches.find((item) => item.id === selectedId) ?? matches[0]
  const isEmpty = Object.values(hardware).every((value) => value === null)

  return (
    <section className="mt-6 rounded-lg bg-panel p-5">
      <h2 className="text-xl font-semibold">Can my PC run it?</h2>

      <input
        type="search"
        aria-label="Search programs"
        placeholder="Search for a game or program"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="mt-3 w-full rounded border border-muted/40 bg-board p-2"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {categoryNames.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={!words && category === name}
            onClick={() => { setCategory(name); setSearch('') }}
            className="cursor-pointer rounded border border-copper px-3 py-1 aria-pressed:bg-copper aria-pressed:text-board"
          >
            {name}
          </button>
        ))}
      </div>

      {!program ? (
        <p className="mt-4 text-muted">No program found. Try another name.</p>
      ) : (
        <>
          <select
            aria-label="Choose a program"
            value={program.id}
            onChange={(event) => setSelectedId(event.target.value)}
            className="mt-3 rounded border border-muted/40 bg-board p-2"
          >
            {matches.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>

          {[
            { title: 'Minimum requirements', needs: program.minimum },
            { title: 'Recommended requirements', needs: program.recommended },
          ].map((group) => (
            <div key={group.title} className="mt-4">
              <h3 className="font-semibold">{group.title}</h3>
              <ul>
                {checkRequirements(hardware, group.needs).map((result) => (
                  <li key={result.item} className="mt-2">
                    {result.item}: <strong className="text-copper">{result.status}</strong>
                    <span className="block text-sm text-muted">
                      Needs: {result.needs}. Yours: {result.yours}.
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <UpgradeList hardware={hardware} program={program} />

          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" disabled={isEmpty} className={buttonStyle}
              onClick={() => exportPdf(hardware, program)}>
              <Download size={18} aria-hidden="true" />
              Download PDF
            </button>
            <button type="button" disabled={isEmpty} className={buttonStyle}
              onClick={() => exportDocx(hardware, program)}>
              <FileText size={18} aria-hidden="true" />
              Download Word
            </button>
          </div>

          <p className="mt-4 text-sm text-muted">
            Meeting the minimum does not guarantee good performance. Items not shown here,
            such as storage, are not checked.
          </p>
          <a href={program.source} target="_blank" rel="noreferrer" className="text-sm underline">
            Official requirements (checked {program.checked})
          </a>
        </>
      )}
    </section>
  )
}
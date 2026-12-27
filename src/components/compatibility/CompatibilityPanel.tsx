import { useState } from 'react'
import { Download } from 'lucide-react'
import software from '../../data/software.json'
import type { HardwareProfile } from '../../types/hardware'
import type { Software } from '../../types/software'
import { checkRequirements } from '../../utils/compatibility'
import { exportPdf } from '../../utils/exportPdf'
import UpgradeList from './UpgradeList'

const programs: Software[] = software

export default function CompatibilityPanel({ hardware }: { hardware: HardwareProfile }) {
  const [selectedId, setSelectedId] = useState(programs[0].id)
  const program = programs.find((item) => item.id === selectedId) ?? programs[0]
  const isEmpty = Object.values(hardware).every((value) => value === null)

  const groups = [
    { title: 'Minimum requirements', needs: program.minimum },
    { title: 'Recommended requirements', needs: program.recommended },
  ]

  return (
    <section className="mt-6 rounded-lg bg-panel p-5">
      <h2 className="text-xl font-semibold">Can my PC run it?</h2>

      <select
        aria-label="Choose a program"
        value={selectedId}
        onChange={(event) => setSelectedId(event.target.value)}
        className="mt-3 rounded border border-muted/40 bg-board p-2"
      >
        {programs.map((item) => (
          <option key={item.id} value={item.id}>{item.name}</option>
        ))}
      </select>

      {groups.map((group) => {
        const results = checkRequirements(hardware, group.needs)
        return (
          <div key={group.title} className="mt-4">
            <h3 className="font-semibold">{group.title}</h3>
            {results.length === 0 && <p className="text-muted">No figures listed here.</p>}
            <ul>
              {results.map((result) => (
                <li key={result.item} className="mt-2">
                  {result.item}: <strong className="text-copper">{result.status}</strong>
                  <span className="block text-sm text-muted">
                    Needs: {result.needs}. Yours: {result.yours}.
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}

      <UpgradeList hardware={hardware} program={program} />

      <button
        type="button"
        disabled={isEmpty}
        onClick={() => exportPdf(hardware, program)}
        className="mt-4 flex cursor-pointer items-center gap-2 rounded bg-copper px-4 py-2 font-semibold text-board disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Download size={18} aria-hidden="true" />
        Download PDF report
      </button>

      <p className="mt-4 text-sm text-muted">
        Meeting the minimum does not guarantee good performance. Items not shown here,
        such as storage, are not checked.
      </p>
      <a href={program.source} target="_blank" rel="noreferrer" className="text-sm underline">
        Official requirements (checked {program.checked})
      </a>
    </section>
  )
}
import { useState } from 'react'
import software from '../../data/software.json'
import moreGames from '../../data/moreGames.json'
import type { HardwareProfile } from '../../types/hardware'
import type { Software } from '../../types/software'
import { checkRequirements } from '../../utils/compatibility'

const programs: Software[] = [...software, ...moreGames]

// Decides which group a program belongs to, using its minimum requirements
function groupOf(hardware: HardwareProfile, program: Software) {
  const results = checkRequirements(hardware, program.minimum)
  if (results.some((r) => r.status === 'Does not meet')) return 'below'

  // Processors and graphics cards cannot be compared, so leave them out here
  const parts = results.filter(
    (r) => r.item !== 'Processor (CPU)' && r.item !== 'Graphics (GPU)',
  )
  const allMet = parts.length > 0 && parts.every((r) => r.status === 'Meets')
  return allMet ? 'passed' : 'unknown'
}

const groups = [
  { key: 'passed', title: 'Memory and Windows checks passed (check processor and graphics)' },
  { key: 'below', title: 'Does not meet the minimum' },
  { key: 'unknown', title: 'Unable to determine' },
]

export default function WhatCanIRun({ hardware }: { hardware: HardwareProfile }) {
  const [show, setShow] = useState(false)
  const isEmpty = Object.values(hardware).every((value) => value === null)

  return (
    <section className="mt-6 rounded-lg bg-panel p-5">
      <h2 className="text-xl font-semibold">What can my PC run?</h2>
      <button
        type="button"
        disabled={isEmpty}
        onClick={() => setShow(!show)}
        className="mt-3 cursor-pointer rounded bg-copper px-4 py-2 font-semibold text-board disabled:cursor-not-allowed disabled:opacity-50"
      >
        {show ? 'Hide results' : 'Check all programs'}
      </button>
      {isEmpty && <p className="mt-2 text-muted">Add your PC details first.</p>}

      {show && !isEmpty && groups.map((group) => {
        const list = programs.filter((p) => groupOf(hardware, p) === group.key)
        return (
          <div key={group.key} className="mt-4">
            <h3 className="font-semibold text-copper">{group.title}: {list.length}</h3>
            <p className="text-muted">{list.map((p) => p.name).join(', ') || 'None'}</p>
          </div>
        )
      })}
    </section>
  )
}
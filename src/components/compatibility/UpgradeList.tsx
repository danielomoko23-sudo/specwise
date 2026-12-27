import type { HardwareProfile } from '../../types/hardware'
import type { Software } from '../../types/software'
import { getSuggestions } from '../../utils/upgrades'

interface UpgradeListProps {
  hardware: HardwareProfile
  program: Software
}

export default function UpgradeList({ hardware, program }: UpgradeListProps) {
  const suggestions = getSuggestions(hardware, program)

  return (
    <div className="mt-4 rounded border border-copper/50 p-4">
      <h3 className="font-semibold">Upgrade suggestions</h3>

      {suggestions.length === 0 && (
        <p className="mt-2 text-muted">
          No suggestions yet. This does not mean your PC meets everything.
          Check for items marked Unable to determine.
        </p>
      )}

      <ul>
        {suggestions.map((suggestion) => (
          <li key={suggestion.item} className="mt-3">
            <strong>{suggestion.item}</strong>
            <span className="block text-sm text-muted">Why: {suggestion.reason}</span>
            <span className="block text-sm">{suggestion.advice}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
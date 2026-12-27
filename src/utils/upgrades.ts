import type { HardwareProfile } from '../types/hardware'
import type { Software } from '../types/software'
import { checkRequirements } from './compatibility'

export interface Suggestion {
  item: string
  reason: string
  advice: string
}

const advice: Record<string, string> = {
  'Memory (RAM)':
    'Ask a technician whether your computer can take more RAM. In some laptops it is fixed in place.',
  'Video memory (VRAM)':
    'Built-in graphics usually cannot be upgraded. If you have a separate graphics card, check that a new one will fit and has enough power.',
  Windows:
    'Check that your computer supports the newer Windows version, and back up your files first.',
}

export function getSuggestions(
  hardware: HardwareProfile,
  program: Software,
): Suggestion[] {
  const suggestions: Suggestion[] = []
  const levels = [
    { name: 'minimum', needs: program.minimum },
    { name: 'recommended', needs: program.recommended },
  ]

  for (const level of levels) {
    for (const result of checkRequirements(hardware, level.needs)) {
      const alreadyListed = suggestions.some((s) => s.item === result.item)

      if (result.status === 'Does not meet' && !alreadyListed) {
        suggestions.push({
          item: result.item,
          reason: `The ${level.name} is ${result.needs}. You have ${result.yours}.`,
          advice: advice[result.item],
        })
      }
    }
  }

  return suggestions
}
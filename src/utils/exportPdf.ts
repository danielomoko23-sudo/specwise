import { jsPDF } from 'jspdf'
import type { HardwareProfile } from '../types/hardware'
import type { Software } from '../types/software'
import { checkRequirements } from './compatibility'
import { getSuggestions } from './upgrades'

export function exportPdf(hardware: HardwareProfile, program: Software) {
  const doc = new jsPDF()
  let y = 20 // distance from the top of the page

  function write(text: string, size = 11) {
    doc.setFontSize(size)
    const lines: string[] = doc.splitTextToSize(text, 180)

    for (const line of lines) {
      if (y > 280) {
        doc.addPage()
        y = 20
      }
      doc.text(line, 15, y)
      y += size * 0.6
    }
  }

  const show = (value: string | number | null, unit = '') =>
    value === null ? 'Not added' : `${value}${unit}`

  write('SpecWise report', 18)
  write(`Date: ${new Date().toLocaleDateString()}`)

  write('Your PC', 14)
  write(`Processor: ${show(hardware.cpu)}`)
  write(`Memory (RAM): ${show(hardware.ramGb, ' GB')}`)
  write(`Graphics: ${show(hardware.gpu)}`)
  write(`Video memory: ${show(hardware.vramGb, ' GB')}`)
  write(`Storage: ${show(hardware.storageGb, ' GB')}`)
  write(`Operating system: ${show(hardware.os)}`)

  write(`Program checked: ${program.name}`, 14)
  const groups = [
    { title: 'Minimum requirements', needs: program.minimum },
    { title: 'Recommended requirements', needs: program.recommended },
  ]

  for (const group of groups) {
    write(group.title, 12)
    for (const r of checkRequirements(hardware, group.needs)) {
      write(`${r.item}: ${r.status} (needs ${r.needs}, yours ${r.yours})`)
    }
  }

  write('Upgrade suggestions', 14)
  const suggestions = getSuggestions(hardware, program)
  if (suggestions.length === 0) write('No suggestions. Some items may still be unknown.')
  for (const s of suggestions) {
    write(`${s.item}: ${s.reason} ${s.advice}`)
  }

  write('Meeting the minimum does not guarantee good performance.')
  write(`Source (checked ${program.checked}): ${program.source}`, 9)

  doc.save('specwise-report.pdf')
}
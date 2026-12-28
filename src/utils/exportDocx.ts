import { Document, HeadingLevel, Packer, Paragraph } from 'docx'
import type { HardwareProfile } from '../types/hardware'
import type { Software } from '../types/software'
import { checkRequirements } from './compatibility'
import { getSuggestions } from './upgrades'

export async function exportDocx(hardware: HardwareProfile, program: Software) {
  const text = (line: string) => new Paragraph({ text: line })
  const heading = (line: string) =>
    new Paragraph({ text: line, heading: HeadingLevel.HEADING_2 })
  const show = (value: string | number | null, unit = '') =>
    value === null ? 'Not added' : `${value}${unit}`

  const children = [
    new Paragraph({ text: 'SpecWise report', heading: HeadingLevel.TITLE }),
    text(`Date: ${new Date().toLocaleDateString()}`),
    heading('Your PC'),
    text(`Processor: ${show(hardware.cpu)}`),
    text(`Memory (RAM): ${show(hardware.ramGb, ' GB')}`),
    text(`Graphics: ${show(hardware.gpu)}`),
    text(`Video memory: ${show(hardware.vramGb, ' GB')}`),
    text(`Storage: ${show(hardware.storageGb, ' GB')}`),
    text(`Operating system: ${show(hardware.os)}`),
    heading(`Program checked: ${program.name}`),
  ]

  const groups = [
    { title: 'Minimum requirements', needs: program.minimum },
    { title: 'Recommended requirements', needs: program.recommended },
  ]

  for (const group of groups) {
    children.push(heading(group.title))
    for (const r of checkRequirements(hardware, group.needs)) {
      children.push(text(`${r.item}: ${r.status} (needs ${r.needs}, yours ${r.yours})`))
    }
  }

  children.push(heading('Upgrade suggestions'))
  const suggestions = getSuggestions(hardware, program)
  if (suggestions.length === 0) {
    children.push(text('No suggestions. Some items may still be unknown.'))
  }
  for (const s of suggestions) {
    children.push(text(`${s.item}: ${s.reason} ${s.advice}`))
  }

  children.push(text('Meeting the minimum does not guarantee good performance.'))
  children.push(text(`Source (checked ${program.checked}): ${program.source}`))

  // Build the file and download it
  const blob = await Packer.toBlob(new Document({ sections: [{ children }] }))
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'specwise-report.docx'
  link.click()
  URL.revokeObjectURL(url)
}
import type { HardwareProfile } from '../types/hardware'
import type { Software } from '../types/software'

const errorMessage = 'The report could not be created. Check your internet and try again.'

export async function exportPdf(hardware: HardwareProfile, program: Software) {
  try {
    const tool = await import('./exportPdf')
    tool.exportPdf(hardware, program)
  } catch {
    window.alert(errorMessage)
  }
}

export async function exportDocx(hardware: HardwareProfile, program: Software) {
  try {
    const tool = await import('./exportDocx')
    await tool.exportDocx(hardware, program)
  } catch {
    window.alert(errorMessage)
  }
}
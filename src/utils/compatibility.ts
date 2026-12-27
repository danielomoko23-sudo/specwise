import type { HardwareProfile } from '../types/hardware'
import type { Requirements } from '../types/software'

export type Status = 'Meets' | 'Does not meet' | 'Unable to determine'

export interface CheckResult {
  item: string
  needs: string
  yours: string
  status: Status
}

// Compares two numbers, such as RAM in GB
function checkGb(item: string, needed: number, yours: number | null): CheckResult {
  let status: Status = 'Unable to determine'
  if (yours !== null) {
    status = yours >= needed ? 'Meets' : 'Does not meet'
  }
  return {
    item,
    needs: `${needed} GB`,
    yours: yours === null ? 'Not added' : `${yours} GB`,
    status,
  }
}

function checkWindows(needed: number, os: string | null): CheckResult {
  const match = os?.match(/windows\s*(\d+(\.\d+)?)/i)
  let status: Status = 'Unable to determine'

  if (match) {
    const yours = Number(match[1])
    if (yours < needed) status = 'Does not meet'
    // Some programs need a particular Windows 10 update, which we don't know
    else if (!(yours === 10 && needed === 10)) status = 'Meets'
  }

  return { item: 'Windows', needs: `Windows ${needed}`, yours: os ?? 'Not added', status }
}

// For parts we cannot compare reliably, such as processors and graphics cards
function cannotCompare(item: string, needs: string, yours: string | null): CheckResult {
  return { item, needs, yours: yours ?? 'Not added', status: 'Unable to determine' }
}

export function checkRequirements(
  hardware: HardwareProfile,
  needs: Requirements,
): CheckResult[] {
  const results: CheckResult[] = []

  if (needs.ramGb !== null) {
    results.push(checkGb('Memory (RAM)', needs.ramGb, hardware.ramGb))
  }
  if (needs.vramGb !== null) {
    results.push(checkGb('Video memory (VRAM)', needs.vramGb, hardware.vramGb))
  }
  if (needs.windows !== null) {
    results.push(checkWindows(needs.windows, hardware.os))
  }
  if (needs.cpu !== null) {
    results.push(cannotCompare('Processor (CPU)', needs.cpu, hardware.cpu))
  }
  if (needs.gpu) {
    results.push(cannotCompare('Graphics (GPU)', needs.gpu, hardware.gpu))
  }

  return results
}
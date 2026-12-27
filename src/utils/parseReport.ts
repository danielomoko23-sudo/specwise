import type { HardwareProfile } from '../types/hardware'

// Returns the text captured by a pattern, or null if it is not found
function find(text: string, pattern: RegExp): string | null {
  return text.match(pattern)?.[1]?.trim() || null
}

// Turns megabytes into gigabytes, for example 512 into 0.5
function toGb(mb: string | null): number | null {
  return mb === null ? null : Math.round((Number(mb) / 1024) * 10) / 10
}

export function parseReport(text: string): HardwareProfile | null {
  const os = find(text, /^\s*Operating System:\s*([^(\r\n]+)/m)
  const cpu = find(text, /^\s*Processor:\s*(.+)$/m)

  // Without these lines, this is not a report we support
  if (os === null || cpu === null) return null

  const drive = find(text, /Drive:\s*C:[\s\S]*?Total Space:\s*([\d.]+)\s*GB/)

  return {
    cpu: cpu.replace(/\(R\)|\(TM\)/g, '').split(/ CPU | @ |\(/)[0].trim(),
    ramGb: toGb(find(text, /^\s*Memory:\s*(\d+)\s*MB RAM/m)),
    gpu: find(text, /^\s*Card name:\s*(.+)$/m)?.replace(/\(R\)|\(TM\)/g, '') ?? null,
    vramGb: toGb(find(text, /^\s*Dedicated Memory:\s*(\d+)\s*MB/m)),
    storageGb: drive === null ? null : Math.round(Number(drive)),
    os,
  }
}
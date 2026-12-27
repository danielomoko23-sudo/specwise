import { useState } from 'react'
import type { ComponentProps } from 'react'
import type { HardwareProfile } from '../../types/hardware'
import { parseReport } from '../../utils/parseReport'

export default function ReportUpload({ onRead }: { onRead: (profile: HardwareProfile) => void }) {
  const [message, setMessage] = useState('')

  const handleChange: ComponentProps<'input'>['onChange'] = async (event) => {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    input.value = '' // lets you choose the same file again

    if (!file.name.toLowerCase().endsWith('.txt') || file.size > 2_000_000) {
      setMessage('Choose a DxDiag .txt report smaller than 2 MB.')
      return
    }

    try {
      const bytes = new Uint8Array(await file.arrayBuffer())
      // Some Windows text files use a different format, called UTF-16
      const format = bytes[0] === 0xff && bytes[1] === 0xfe ? 'utf-16le' : 'utf-8'
      const profile = parseReport(new TextDecoder(format).decode(bytes))

      if (profile === null) {
        setMessage('This does not look like an English DxDiag report.')
        return
      }
      onRead(profile)
      setMessage('Report read. Check the boxes below, then select Show my PC.')
    } catch {
      setMessage('The file could not be read. Try creating the report again.')
    }
  }

  return (
    <section className="mt-6 rounded-lg bg-panel p-5">
      <label className="block">
        <span className="text-xl font-semibold">Upload a Windows report</span>
        <span className="block text-sm text-muted">
          The file is read in your browser and is not sent anywhere.
        </span>
        <input type="file" accept=".txt" onChange={handleChange} className="mt-3 block" />
      </label>
      <p role="status" className="mt-2 text-copper">{message}</p>
    </section>
  )
}
import { useState } from 'react'
import type { ComponentProps } from 'react'
import type { HardwareProfile } from '../../types/hardware'
import { toProfile, validateHardware } from '../../utils/validateHardware'
import type { FormErrors, FormValues } from '../../utils/validateHardware'

const fields: { name: keyof FormValues; label: string; example: string }[] = [
  { name: 'cpu', label: 'Processor (CPU)', example: 'Intel Core i5-8250U' },
  { name: 'ramGb', label: 'Memory (RAM) in GB', example: '8' },
  { name: 'gpu', label: 'Graphics (GPU)', example: 'Intel UHD Graphics 620' },
  { name: 'vramGb', label: 'Video memory (VRAM) in GB', example: '2' },
  { name: 'storageGb', label: 'Storage in GB', example: '256' },
  { name: 'os', label: 'Operating system', example: 'Windows 11' },
]

interface HardwareFormProps {
  initial?: HardwareProfile | null
  onSave: (profile: HardwareProfile) => void
}

export default function HardwareForm({ initial, onSave }: HardwareFormProps) {
  // Start with the report details if there are any, otherwise empty boxes
  const [values, setValues] = useState<FormValues>(() => ({
    cpu: initial?.cpu ?? '',
    ramGb: initial?.ramGb?.toString() ?? '',
    gpu: initial?.gpu ?? '',
    vramGb: initial?.vramGb?.toString() ?? '',
    storageGb: initial?.storageGb?.toString() ?? '',
    os: initial?.os ?? '',
  }))
  const [errors, setErrors] = useState<FormErrors>({})

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = (event) => {
    event.preventDefault()
    const newErrors = validateHardware(values)
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      onSave(toProfile(values))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 rounded-lg bg-panel p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block">
            <span className="text-muted">{field.label}</span>
            <input
              type="text"
              value={values[field.name]}
              placeholder={`Example: ${field.example}`}
              onChange={(event) =>
                setValues({ ...values, [field.name]: event.target.value })
              }
              className="mt-1 w-full rounded border border-muted/40 bg-board p-2"
            />
            {errors[field.name] && (
              <span role="alert" className="text-sm text-copper">
                {errors[field.name]}
              </span>
            )}
          </label>
        ))}
      </div>
      <button
        type="submit"
        className="mt-5 cursor-pointer rounded bg-copper px-4 py-2 font-semibold text-board"
      >
        Show my PC
      </button>
    </form>
  )
}
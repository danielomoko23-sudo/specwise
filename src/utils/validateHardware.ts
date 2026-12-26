import type { HardwareProfile } from '../types/hardware'

// What is typed into the form (always text)
export type FormValues = Record<keyof HardwareProfile, string>
export type FormErrors = Partial<FormValues>

export function validateHardware(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  for (const field of ['ramGb', 'vramGb', 'storageGb'] as const) {
    const text = values[field].trim()
    const number = Number(text)

    if (text !== '' && (!Number.isFinite(number) || number <= 0)) {
      errors[field] = 'Type only a number above 0, for example 8.'
    }
  }

  return errors
}

export function toProfile(values: FormValues): HardwareProfile {
  const toText = (value: string) => value.trim() || null
  const toNumber = (value: string) => (value.trim() === '' ? null : Number(value))

  return {
    cpu: toText(values.cpu),
    ramGb: toNumber(values.ramGb),
    gpu: toText(values.gpu),
    vramGb: toNumber(values.vramGb),
    storageGb: toNumber(values.storageGb),
    os: toText(values.os),
  }
}
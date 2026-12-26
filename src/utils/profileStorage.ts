import type { HardwareProfile } from '../types/hardware'

export interface SavedProfile {
  id: string
  name: string
  hardware: HardwareProfile
}

const STORAGE_KEY = 'specwise.profiles'

// Checks that a stored item has the shape we expect
function isSavedProfile(item: unknown): item is SavedProfile {
  const profile = item as SavedProfile
  return (
    typeof profile?.id === 'string' &&
    typeof profile.name === 'string' &&
    typeof profile.hardware === 'object' &&
    profile.hardware !== null
  )
}

export function loadProfiles(): SavedProfile[] {
  try {
    const text = localStorage.getItem(STORAGE_KEY)
    const data: unknown = text ? JSON.parse(text) : []
    return Array.isArray(data) ? data.filter(isSavedProfile) : []
  } catch {
    return []
  }
}

export function storeProfiles(profiles: SavedProfile[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles))
    return true
  } catch {
    return false
  }
}
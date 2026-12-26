import { useState } from 'react'
import type { HardwareProfile } from '../../types/hardware'
import { loadProfiles, storeProfiles } from '../../utils/profileStorage'
import type { SavedProfile } from '../../utils/profileStorage'

interface ProfilePanelProps {
  current: HardwareProfile
  onOpen: (hardware: HardwareProfile) => void
}

export default function ProfilePanel({ current, onOpen }: ProfilePanelProps) {
  const [profiles, setProfiles] = useState<SavedProfile[]>(loadProfiles)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function update(next: SavedProfile[], success: string) {
    if (storeProfiles(next)) {
      setProfiles(next)
      setMessage(success)
    } else {
      setMessage('Your browser could not save. Check that site storage is allowed.')
    }
  }

  function handleSave() {
    if (Object.values(current).every((value) => value === null)) {
      setMessage('Add your PC details and select Show my PC first.')
      return
    }
    if (name.trim() === '') {
      setMessage('Type a name for this profile.')
      return
    }
    const profile = { id: crypto.randomUUID(), name: name.trim(), hardware: current }
    update([...profiles, profile], 'Profile saved.')
    setName('')
  }

  function handleDelete(profile: SavedProfile) {
    if (window.confirm(`Delete "${profile.name}"?`)) {
      update(profiles.filter((item) => item.id !== profile.id), 'Profile deleted.')
    }
  }

  return (
    <section className="mt-6 rounded-lg bg-panel p-5">
      <h2 className="text-xl font-semibold">Saved profiles</h2>

      <div className="mt-3 flex flex-wrap gap-2">
        <input
          type="text"
          aria-label="Profile name"
          placeholder="Example: My Dell laptop"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="flex-1 rounded border border-muted/40 bg-board p-2"
        />
        <button
          type="button"
          onClick={handleSave}
          className="cursor-pointer rounded bg-copper px-4 py-2 font-semibold text-board"
        >
          Save profile
        </button>
      </div>

      <p role="status" className="mt-2 text-copper">{message}</p>

      {profiles.length === 0 && <p className="text-muted">No saved profiles yet.</p>}

      <ul>
        {profiles.map((profile) => (
          <li key={profile.id} className="mt-2 flex items-center gap-4">
            <span className="flex-1">{profile.name}</span>
            <button type="button" onClick={() => onOpen(profile.hardware)} className="cursor-pointer underline">
              Open
            </button>
            <button type="button" onClick={() => handleDelete(profile)} className="cursor-pointer underline">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
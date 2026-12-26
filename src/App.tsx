import { useState } from 'react'
import { AppWindow, Cpu, Gauge, HardDrive, MemoryStick, Monitor } from 'lucide-react'
import AppShell from './components/layout/AppShell'
import SpecCard from './components/dashboard/SpecCard'
import HardwareForm from './components/input/HardwareForm'
import ProfilePanel from './components/profiles/ProfilePanel'
import type { HardwareProfile } from './types/hardware'

const emptyProfile: HardwareProfile = {
  cpu: null,
  ramGb: null,
  gpu: null,
  vramGb: null,
  storageGb: null,
  os: null,
}

export default function App() {
  const [profile, setProfile] = useState<HardwareProfile>(emptyProfile)

  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Your PC</h1>
      <p className="mt-1 text-muted">Type your details below, then select Show my PC.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SpecCard label="Processor (CPU)" value={profile.cpu} icon={Cpu} />
        <SpecCard label="Memory (RAM)" value={profile.ramGb} unit="GB" icon={MemoryStick} />
        <SpecCard label="Graphics (GPU)" value={profile.gpu} icon={Monitor} />
        <SpecCard label="Video memory (VRAM)" value={profile.vramGb} unit="GB" icon={Gauge} />
        <SpecCard label="Storage" value={profile.storageGb} unit="GB" icon={HardDrive} />
        <SpecCard label="Operating system" value={profile.os} icon={AppWindow} />
      </div>
      <HardwareForm onSave={setProfile} />
      <ProfilePanel current={profile} onOpen={setProfile} />
    </AppShell>
  )
}
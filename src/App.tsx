import { useState } from 'react'
import { AppWindow, Cpu, Gauge, HardDrive, MemoryStick, Monitor } from 'lucide-react'
import AppShell from './components/layout/AppShell'
import SpecCard from './components/dashboard/SpecCard'
import AboutSection from './components/dashboard/AboutSection'
import HardwareForm from './components/input/HardwareForm'
import ReportUpload from './components/input/ReportUpload'
import ProfilePanel from './components/profiles/ProfilePanel'
import CompatibilityPanel from './components/compatibility/CompatibilityPanel'
import WhatCanIRun from './components/compatibility/WhatCanIRun'
import explanations from './data/explanations.json'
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
  // Details read from a report, waiting for you to check them
  const [draft, setDraft] = useState<HardwareProfile | null>(null)
  const [formVersion, setFormVersion] = useState(0)

  function handleReport(found: HardwareProfile) {
    setDraft(found)
    setFormVersion(formVersion + 1) // restarts the form with the new details
  }

  return (
    <AppShell>
      <h1 className="text-3xl font-bold">Your PC</h1>
      <p className="mt-1 text-muted">Upload a report or type your details, then select Show my PC.</p>
      <div className="mt-6 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SpecCard label="Processor (CPU)" value={profile.cpu} icon={Cpu} explanation={explanations.cpu} />
        <SpecCard label="Memory (RAM)" value={profile.ramGb} unit="GB" icon={MemoryStick} explanation={explanations.ramGb} />
        <SpecCard label="Graphics (GPU)" value={profile.gpu} icon={Monitor} explanation={explanations.gpu} />
        <SpecCard label="Video memory (VRAM)" value={profile.vramGb} unit="GB" icon={Gauge} explanation={explanations.vramGb} />
        <SpecCard label="Storage" value={profile.storageGb} unit="GB" icon={HardDrive} explanation={explanations.storageGb} />
        <SpecCard label="Operating system" value={profile.os} icon={AppWindow} explanation={explanations.os} />
      </div>
      <ReportUpload onRead={handleReport} />
      <HardwareForm key={formVersion} initial={draft} onSave={setProfile} />
      <ProfilePanel current={profile} onOpen={setProfile} />
      <WhatCanIRun hardware={profile} />
      <CompatibilityPanel hardware={profile} />
      <AboutSection />
    </AppShell>
  )
}
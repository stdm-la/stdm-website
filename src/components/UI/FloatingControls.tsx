'use client'

import WhatsAppButton from '@/components/Leads/WhatsAppButton'
import ThemeMenu from '@/components/Theme/ThemeMenu'
import ScrollButtons from '@/components/UI/ScrollButtons'

/**
 * One bottom-right stack so the scroll arrows, WhatsApp button and theme
 * toggle never cover each other. On narrow screens the stack sits above the
 * cookie banner; from 1120px the banner stays on the left.
 */
const FloatingControls = () => {
  return (
    <div className="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] z-[1200] flex flex-col items-end gap-3 bottom-[calc(var(--cookie-banner-offset,0px)+max(1rem,env(safe-area-inset-bottom)))] min-[1120px]:bottom-[max(1rem,env(safe-area-inset-bottom))]">
      <ScrollButtons />
      <WhatsAppButton />
      <ThemeMenu />
    </div>
  )
}

export default FloatingControls

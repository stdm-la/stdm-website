import { buildGtmHeadScript, buildGtmNoscriptSrc } from '@/lib/gtm'

export function GoogleTagManagerHead({ containerId }: { containerId: string }) {
  return <script dangerouslySetInnerHTML={{ __html: buildGtmHeadScript(containerId) }} />
}

export function GoogleTagManagerNoscript({ containerId }: { containerId: string }) {
  return (
    <noscript>
      <iframe
        src={buildGtmNoscriptSrc(containerId)}
        height="0"
        width="0"
        title="Google Tag Manager"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  )
}

/**
 * Public GTM container ID from NEXT_PUBLIC_GTM_ID.
 * Missing, empty, or invalid values keep Google Tag Manager off.
 */
const GTM_CONTAINER_ID_PATTERN = /^GTM-[A-Z0-9]+$/

export function getGtmContainerId(
  raw: string | undefined = process.env.NEXT_PUBLIC_GTM_ID,
): string | null {
  if (typeof raw !== 'string') return null
  const id = raw.trim()
  if (!GTM_CONTAINER_ID_PATTERN.test(id)) return null
  return id
}

/** Official GTM head snippet. `containerId` must already be validated. */
export function buildGtmHeadScript(containerId: string): string {
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${containerId}');`
}

export function buildGtmNoscriptSrc(containerId: string): string {
  return `https://www.googletagmanager.com/ns.html?id=${containerId}`
}

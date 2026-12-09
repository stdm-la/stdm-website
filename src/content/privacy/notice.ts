/**
 * Public privacy notice for stdm-la.com (Costa Rica Ley 8968), version 1.0.
 *
 * The body below is the lawyer's Spanish text, verbatim. Do not paraphrase it.
 * Each notice has two date placeholders. They are filled from
 * PRIVACY_NOTICE_PUBLISHED_ON for that language. Change both strings together
 * at release: the Spanish "vigente desde" line and version history, and the
 * English "effective from" line and version history.
 */
export const PRIVACY_NOTICE_PUBLISHED_ON = {
  es: '8 de diciembre de 2026',
  en: 'December 8, 2026',
} as const

export const PUBLICATION_DATE_PLACEHOLDER = {
  es: '[fecha de publicación]',
  en: '[publication date]',
} as const

export type PrivacyNoticeLanguage = keyof typeof PRIVACY_NOTICE_PUBLISHED_ON

const PRIVACY_NOTICE_SOURCE = `# AVISO DE PRIVACIDAD DE stdm-la.com

**Versión 1.0 – vigente desde [fecha de publicación]**

**English version:** https://stdm-la.com/privacy

## 1. Quién es el responsable de tus datos

El responsable de tus datos es **SIS TECHNOLOGIES DIGITAL MARKETING SOCIEDAD DE RESPONSABILIDAD LIMITADA**, que usa la marca comercial **STDM**, cédula jurídica 3-102-751433, con domicilio en **San José, Costa Rica**.

Medio de contacto y para recibir comunicaciones sobre tus datos personales: **correo electrónico contact@stdm-la.com**. Teléfono y WhatsApp: +506 8517 4990. Si, al ejercer tus derechos, necesitas la dirección física de STDM, pídela a contact@stdm-la.com y te la enviaremos.

## 2. Qué datos recogemos y para qué

**a) Si nos contactas por el formulario del sitio, por correo, por teléfono o por WhatsApp (contacto comercial).**

- **Datos:** los que escribas en el formulario o en tu mensaje (por ejemplo, nombre, correo, teléfono, empresa y el contenido de tu consulta) y tu número de teléfono si nos escribes por WhatsApp.
- **Para qué:** responder tu consulta, prepararte una propuesta y dar seguimiento a tu solicitud de servicios de TI, marketing digital o soporte técnico.
- **Obligatorio o facultativo:** dar tus datos es voluntario. Si no los das, no podemos responderte por ese medio. Los campos del formulario marcados con asterisco (*) son obligatorios.
- **No los vendemos.** No te enviaremos comunicaciones comerciales (novedades, promociones) salvo que lo aceptes en una casilla aparte y opcional. Puedes retirar esa aceptación cuando quieras.

**b) Si eres cliente de STDM.**

- **Datos:** los de tu empresa y de las personas de contacto (nombre, puesto, correo, teléfono), los datos de facturación y los que necesitemos para prestarte el servicio contratado.
- **Para qué:** firmar y ejecutar el contrato, prestarte el servicio, facturarte, cobrar y cumplir las obligaciones legales y tributarias que nos corresponden.
- **Cuando prestamos un servicio con acceso a datos personales de terceros** (por ejemplo, de tus empleados o clientes), los tratamos solo siguiendo tus instrucciones y según el acuerdo de tratamiento de datos que firmemos contigo.

**c) Datos técnicos y cookies del sitio.**

- **Aviso de cookies.** El sitio muestra un aviso de cookies con un solo botón, «Entendido», que lo cierra.
- **Cookies y almacenamiento propios del sitio:**
- **cookie_consent:** recuerda que ya cerraste el aviso de cookies. Dura 1 año.
- **language:** guarda tu elección de idioma si eliges ver el sitio en inglés. Dura 1 año.
- **language y theme** (almacenamiento local del navegador): guardan tu idioma y tu preferencia de tema claro u oscuro.
- Estas cookies y datos sirven para el funcionamiento del sitio y para recordar tus preferencias. No los usamos para identificarte.
- **Formulario de contacto (HubSpot).** El formulario de la página de contacto lo provee HubSpot, que puede usar sus propias cookies en tu navegador.
- **Analítica y publicidad.** No incorporamos en el sitio herramientas de analítica ni de publicidad. Si algún día las usamos, actualizaremos este aviso.
- **Datos técnicos de la visita** (como tu dirección IP, el tipo de navegador y la fecha y hora), que pueden quedar registrados por el proveedor que aloja y distribuye el sitio, por seguridad y funcionamiento.
- **Cómo desactivarlas o borrarlas.** Puedes borrar o bloquear las cookies y el almacenamiento local desde la configuración de tu navegador, normalmente en la sección de privacidad o de cookies y datos de sitios, incluso solo para stdm-la.com. Si lo haces, el sitio puede volver a mostrarte el aviso de cookies y usar el idioma y el tema por defecto. Si bloqueas las cookies de terceros, el formulario de contacto puede no funcionar igual.

**d) Personas que aparecen en el sitio.** Si apareces en el sitio y no quieres estar, o quieres que cambiemos tu información, escríbenos y lo hacemos.

**e) Base de talento de TI.** Si quieres formar parte de nuestra base de talento de TI, escribe a **talento@stdm-la.com**.

## 3. Con qué base legal tratamos tus datos

- **Tu consentimiento.** La Ley 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales, art. 5, exige tu consentimiento expreso, que debe constar por escrito, en documento físico o electrónico. Cuando nos escribes por el formulario y marcas la casilla de aceptación, nos autorizas a usar tus datos para lo que aquí se explica. Puedes revocar ese consentimiento de la misma forma, sin efecto retroactivo.
- **Obligaciones legales.** Algunos datos (por ejemplo, los de facturación) debemos conservarlos o entregarlos porque una norma lo exige. En esos casos no se requiere tu consentimiento expreso (Ley 8968, art. 5.2.c).
- **Contratos con clientes.** Los datos que nos das al contratar nuestros servicios los usamos para preparar, firmar y ejecutar el contrato, conforme a lo que se acuerde en él.

## 4. Con quién compartimos tus datos y cómo manejamos la nube extranjera

- **No vendemos tus datos** ni los cedemos a terceros para que los usen para sus propios fines. La Ley 8968, art. 14, dispone que los responsables solo pueden transferir datos «cuando el titular del derecho haya autorizado expresa y válidamente tal transferencia». Si algún día tuviéramos que transferir tus datos a un tercero distinto de los proveedores que se explican abajo, te lo pediríamos antes.
- **Proveedores tecnológicos.** Para operar usamos servicios de proveedores que pueden alojar o procesar datos fuera de Costa Rica:
- **Microsoft 365** (correo, almacenamiento y colaboración);
- **HubSpot** (formulario de contacto);
- **WhatsApp (Meta)**, si nos escribes por ese medio;
- el **proveedor que aloja y distribuye el sitio**.
- **Cómo lo manejamos.** Te informamos aquí, antes de que nos des tus datos, de que pueden quedar en servidores fuera de Costa Rica. Usamos a estos proveedores para prestar el servicio que nos contrataste o que nos pediste, no para otros fines, y limitamos el acceso a las personas de STDM que lo necesitan. Al enviar el formulario y aceptar, quedas informado de este tratamiento.
- **Autoridades.** Entregaremos datos a una autoridad solo si lo ordena una autoridad judicial competente o una norma legal.

## 5. Por cuánto tiempo conservamos tus datos

La Ley 8968, art. 6.1, nos obliga a eliminar los datos que dejaron de ser pertinentes o necesarios para la finalidad con que se recogieron. Por eso:

- **Si solo nos contactaste** y no llegó a haber contrato: hasta **12 meses** desde tu último contacto con nosotros. Después los eliminamos.
- **Si eres cliente:** mientras dure el contrato y, después, durante el plazo que las normas aplicables nos obliguen a conservar los documentos contables y tributarios.
- **Si pides que eliminemos tus datos o revocas tu consentimiento,** los eliminamos, salvo los que una norma nos obligue a conservar.
- **Cookies:** hasta 1 año, o hasta que las borres desde tu navegador.

## 6. Tus derechos y cómo ejercerlos

Según la Ley 8968, art. 7, tienes derecho a:

- **Acceso:** saber si tenemos datos tuyos, cuáles son, para qué los recogimos y el uso que les dimos, y recibirlos por escrito.
- **Rectificación:** que corrijamos o actualicemos los datos inexactos o incompletos.
- **Supresión (cancelación o eliminación):** que eliminemos tus datos cuando se hayan tratado en contra de la ley o sin tu autorización.
- **Consentir la cesión** de tus datos, y **revocar** tu consentimiento en cualquier momento, sin efecto retroactivo (art. 5.2).

**Cómo ejercerlos:** escribe a **contact@stdm-la.com**, indicando tu nombre, el derecho que quieres ejercer y cómo contactarte. Podemos pedirte que confirmes tu identidad. Es **gratis**. Te respondemos en un máximo de **5 días hábiles** desde que recibimos tu solicitud (Ley 8968, art. 7).

**Si no estás conforme,** tienes derecho a un procedimiento administrativo sencillo y rápido ante la Agencia de Protección de Datos de los Habitantes (**PRODHAB**), sin perjuicio de las garantías jurisdiccionales (Ley 8968, art. 13).

## 7. Cómo protegemos tus datos

Adoptamos medidas técnicas y de organización para proteger tus datos contra alteración, destrucción, pérdida y acceso no autorizado, como exige la Ley 8968, art. 10, y quienes intervienen en el tratamiento están obligados a guardar confidencialidad, incluso después de terminar su relación con nosotros (art. 11). Si ocurre un incidente que afecte tus datos, te informaremos conforme a la ley. Ningún sistema es completamente seguro, por eso te pedimos no enviarnos datos sensibles (por ejemplo, de salud, religión o vida sexual) por el formulario ni por WhatsApp.

## 8. Menores de edad

Este sitio y nuestros servicios están dirigidos a empresas y a personas mayores de 18 años. No recogemos a sabiendas datos de menores de edad. Si crees que un menor nos dio sus datos, escríbenos y los eliminamos.

## 9. Cambios a este aviso

Podemos actualizar este aviso. Publicaremos la versión nueva en esta página, con su número de versión y su fecha, y guardaremos el historial de versiones. Si el cambio afecta la finalidad para la que nos diste tus datos, te lo avisamos y, si hace falta, te pedimos un nuevo consentimiento.

**Historial de versiones:** 1.0 – [fecha de publicación] – primera versión.

## 10. Contacto

- **Privacidad y ejercicio de derechos:** contact@stdm-la.com
- **Base de talento de TI:** talento@stdm-la.com
- **Teléfono y WhatsApp:** +506 8517 4990
- **Domicilio:** San José, Costa Rica
`
export function resolvePrivacyNoticeMarkdown(
  source: string,
  language: PrivacyNoticeLanguage,
): string {
  const placeholder = PUBLICATION_DATE_PLACEHOLDER[language]
  const publishedOn = PRIVACY_NOTICE_PUBLISHED_ON[language]
  const occurrences = source.split(placeholder).length - 1
  if (occurrences !== 2) {
    throw new Error(
      `Privacy notice (${language}) expected 2 publication-date placeholders, found ${occurrences}.`,
    )
  }
  return source.split(placeholder).join(publishedOn)
}

export type PrivacyBlock =
  | { type: 'h1'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'hr' }

/** Headings, paragraphs and lists, in the notice's own order. */
export function parsePrivacyNotice(markdown: string): PrivacyBlock[] {
  const blocks: PrivacyBlock[] = []
  const lines = markdown.split('\n')
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    if (line.trim() === '') {
      index += 1
      continue
    }
    if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3) })
      index += 1
      continue
    }
    if (line.startsWith('# ')) {
      blocks.push({ type: 'h1', text: line.slice(2) })
      index += 1
      continue
    }
    if (line === '---') {
      blocks.push({ type: 'hr' })
      index += 1
      continue
    }
    if (line.startsWith('- ')) {
      const items: string[] = []
      while (index < lines.length && lines[index].startsWith('- ')) {
        items.push(lines[index].slice(2))
        index += 1
      }
      blocks.push({ type: 'ul', items })
      continue
    }
    blocks.push({ type: 'p', text: line })
    index += 1
  }

  return blocks
}

function assertBlocksMatchSource(source: string, blocks: PrivacyBlock[]) {
  const fromBlocks = blocks
    .map((block) => {
      if (block.type === 'ul') return block.items.join('\n')
      if (block.type === 'hr') return '---'
      return block.text
    })
    .join('\n')
  const fromSource = source
    .split('\n')
    .map((line) => line.replace(/^## /, '').replace(/^# /, '').replace(/^- /, ''))
    .filter((line) => line.trim() !== '')
    .join('\n')

  if (fromBlocks !== fromSource) {
    throw new Error('Privacy notice parser dropped or changed the legal text.')
  }
}

/** Parse a notice whose source contains exactly two publication-date placeholders. */
export function buildPrivacyNoticeBlocks(
  source: string,
  language: PrivacyNoticeLanguage,
): PrivacyBlock[] {
  const markdown = resolvePrivacyNoticeMarkdown(source, language)
  const blocks = parsePrivacyNotice(markdown)
  assertBlocksMatchSource(markdown, blocks)

  const placeholder = PUBLICATION_DATE_PLACEHOLDER[language]
  if (markdown.includes(placeholder)) {
    throw new Error(`Privacy notice (${language}) still contains a publication-date placeholder.`)
  }

  const publishedOn = PRIVACY_NOTICE_PUBLISHED_ON[language]
  const publishedOnCount = markdown.split(publishedOn).length - 1
  if (publishedOnCount !== 2) {
    throw new Error(
      `Privacy notice (${language}) expected the publication date twice, found ${publishedOnCount}.`,
    )
  }

  const sectionCount = blocks.filter((block) => block.type === 'h2').length
  if (sectionCount !== 10 || blocks[0]?.type !== 'h1' || blocks[1]?.type !== 'p') {
    throw new Error(
      'Privacy notice structure does not match version 1.0 (title, version line, 10 sections).',
    )
  }

  return blocks
}

export const privacyNoticeBlocks = buildPrivacyNoticeBlocks(PRIVACY_NOTICE_SOURCE, 'es')

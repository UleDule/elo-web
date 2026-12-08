// Strukturerte data (JSON-LD). Tegnet < byttes ut med sin unicode-kode, som Next
// anbefaler, så tekst i dataene aldri kan avslutte script-taggen.
const ESCAPED_LT = String.fromCharCode(92) + 'u003c'

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, ESCAPED_LT) }}
    />
  )
}

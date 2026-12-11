// DT-622 DT-625 Sprint 8
// Preston Ball
// Modular header paragraph card component supporting rich body text, bullet formatting, and custom typography

import { useTranslation } from 'react-i18next'
import '../../../styles/components/modular/cards/HeaderParagraphCard.css'
import CardBody, { resolveLocalizedText } from './CardBase'
// DT-893: shared formatting rules (untouched defaults ignored, bold can be turned off)
import { typographyStyle } from '../typographyStyle'

export default function HeaderParagraphCard ({
  header,
  headerPath,
  paragraph,
  paragraphPath,
  alignment = 'left',
  typography = {},
  style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedHeader = resolveLocalizedText(t, headerPath, header, lang)
  const resolvedParagraph = resolveLocalizedText(t, paragraphPath, paragraph, lang)

  const alignClass = `card--align-${alignment || 'left'}`
  const headerTypo = typography.header || {}
  const textTypo = typography.paragraph || typography.text || {}

  const headerStyle = typographyStyle(headerTypo)
  const textStyle = typographyStyle(textTypo)

  return (
    <article className={`card--text ${alignClass}`} style={style}>
      {resolvedHeader && <h3 style={headerStyle}>{resolvedHeader}</h3>}
      {resolvedParagraph && (
        <div style={textStyle}>
          <CardBody text={resolvedParagraph} />
        </div>
      )}
    </article>
  )
}

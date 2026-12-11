// DT-622 Sprint 8
// Preston Ball
// Modular image card component supporting split media alignment and responsive layout

import { useTranslation } from 'react-i18next'
import '../../../styles/components/modular/cards/ImageCard.css'
import CardBody, { resolveLocalizedText } from './CardBase'
import resolveImageUrl from '../resolveImageUrl'
// DT-893: shared formatting rules (untouched defaults ignored, bold can be turned off)
import { typographyStyle } from '../typographyStyle'

export default function ImageCard ({
  header,
  headerPath,
  paragraph,
  paragraphPath,
  imageUrl,
  imageAlt = '',
  imageAltPath,
  alignment = 'left',
  typography = {},
  style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedHeader = resolveLocalizedText(t, headerPath, header, lang)
  const resolvedParagraph = resolveLocalizedText(t, paragraphPath, paragraph, lang)
  const resolvedImageAlt = resolveLocalizedText(t, imageAltPath, imageAlt, lang)

  const alignClass = alignment === 'right' ? 'card--image-right' : 'card--image-left'
  const headerTypo = typography.header || {}
  const textTypo = typography.paragraph || typography.text || {}

  const headerStyle = typographyStyle(headerTypo)
  const textStyle = typographyStyle(textTypo)
  const resolvedUrl = resolveImageUrl(imageUrl)

  return (
    <article className={`card--image ${alignClass}`} style={style}>
      {resolvedUrl && (
        <img
          className="card__image"
          src={resolvedUrl}
          alt={resolvedImageAlt || resolvedHeader || ''}
          loading="lazy"
        />
      )}
      <div className="card__content">
        {resolvedHeader && <h3 style={headerStyle}>{resolvedHeader}</h3>}
        {resolvedParagraph && (
          <div style={textStyle}>
            <CardBody text={resolvedParagraph} />
          </div>
        )}
      </div>
    </article>
  )
}

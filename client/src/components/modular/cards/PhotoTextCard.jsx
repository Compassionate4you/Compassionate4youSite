import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import CardBody, { resolveLocalizedText } from './CardBase'
import resolveImageUrl from '../resolveImageUrl'
import { typographyStyle } from '../typographyStyle'
import '../../../styles/components/modular/cards/PhotoTextCard.css'

// DT-902: Bordered photo/text card with alternating imagery and formatted translated copy.
export default function PhotoTextCard ({
  header,
  headerPath,
  paragraph,
  paragraphPath,
  imageUrl,
  imageAlt = '',
  imageAltPath,
  imagePosition = 'left',
  typography = {},
  style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedHeader = resolveLocalizedText(t, headerPath, header, lang)
  const resolvedParagraph = resolveLocalizedText(t, paragraphPath, paragraph, lang)
  const resolvedImageAlt = resolveLocalizedText(t, imageAltPath, imageAlt, lang)

  const titleId = useId()
  const headerStyle = typographyStyle(typography.header || {})
  const bodyStyle = typographyStyle(typography.paragraph || typography.text || {})

  return (
    <article
      className={`c4-photo-card${imagePosition === 'right' ? ' c4-photo-card--right' : ''}${imageUrl ? '' : ' c4-photo-card--text-only'}`}
      aria-labelledby={resolvedHeader ? titleId : undefined}
      style={style}
    >
      {imageUrl && <img className='c4-photo-card__image' src={resolveImageUrl(imageUrl)} alt={resolvedImageAlt || resolvedHeader || ''} loading='lazy' />}
      <div className='c4-photo-card__content' dir='auto'>
        {resolvedHeader && <h3 id={titleId} className='c4-photo-card__title' style={headerStyle}>{resolvedHeader}</h3>}
        {resolvedParagraph && <div className='c4-photo-card__body' style={bodyStyle}><CardBody text={resolvedParagraph} /></div>}
      </div>
    </article>
  )
}

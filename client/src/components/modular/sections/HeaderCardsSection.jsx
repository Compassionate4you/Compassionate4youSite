import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeading, { useSectionTitleId } from './SectionHeading'
import SectionIcon from './SectionIcon'
import resolveImageUrl from '../resolveImageUrl'
import { resolveLocalizedText, resolveContentText, resolveLocalizedList } from '../cards/CardBase'
// DT-902: Load the shared foundation and this layout's styles.
import '../../../styles/components/modular/sections/SectionShared.css'
import '../../../styles/components/modular/sections/HeaderCardsSection.css'

/**
 * Presentation only. Items: { id, title?, description, iconName?, listItems? }[].
 * headerPosition: 'left' (default) | 'right'; the header comes first on mobile.
 * Background images are decorative; all meaningful content belongs in text props.
 */
// DT-902: Allow selected sections to use the global white surface and matching text.
// DT-902: Preserve reference benefit lists as semantic lists beneath introductory copy.
// DT-902: Support a gray surface alongside white, retaining the default for other values.
export default function HeaderCardsSection ({
  title, titlePath, subtitle, subtitlePath, label, labelPath,
  items = [], backgroundImageUrl, headerPosition = 'left', surface, style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedTitle = resolveLocalizedText(t, titlePath, title, lang)
  const resolvedSubtitle = resolveLocalizedText(t, subtitlePath, subtitle, lang)
  const resolvedLabel = resolveLocalizedText(t, labelPath, label, lang)

  const titleId = useSectionTitleId(resolvedTitle)
  const [failedImage, setFailedImage] = useState(null)
  const resolvedBackground = resolveImageUrl(backgroundImageUrl)
  const hasBackground = Boolean(resolvedBackground && resolvedBackground !== failedImage)

  return (
    <section
      className={`c4-section c4-header-cards${surface === 'white' || surface === 'gray' ? ` c4-header-cards--${surface}` : ''}${headerPosition === 'right' ? ' c4-header-cards--right' : ''}${hasBackground ? ' c4-header-cards--image' : ''}`}
      aria-labelledby={titleId}
      style={style}
    >
      {hasBackground && (
        <img
          className='c4-header-cards__background'
          src={resolvedBackground}
          alt=''
          onError={() => setFailedImage(resolvedBackground)}
        />
      )}
      <div className='c4-section__inner c4-header-cards__inner'>
        <SectionHeading id={titleId} title={resolvedTitle} subtitle={resolvedSubtitle} label={resolvedLabel} />
        <ol className='c4-header-cards__grid'>
          {items.map((item, index) => {
            const itemTitle = resolveContentText(t, item, ['title', 'heading'], lang)
            const itemDesc = resolveContentText(t, item, ['description', 'text'], lang)
            const itemList = resolveLocalizedList(t, item.listItems_path, item.listItems)
            return (
              <li className='c4-header-cards__card' key={item.id} style={item.style}>
                <span className='c4-header-cards__icon'><SectionIcon name={item.iconName} /></span>
                {itemTitle && <h3 className='c4-header-cards__card-title'>{itemTitle}</h3>}
                {itemDesc && <p className='c4-section__description'>{itemDesc}</p>}
                {itemList?.length > 0 && (
                  <ul className='c4-section__description'>
                    {itemList.map((text, idx) => <li key={idx}>{text}</li>)}
                  </ul>
                )}
                <span className='c4-header-cards__number' aria-hidden='true'>{index + 1}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

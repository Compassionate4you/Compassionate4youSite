import { useTranslation } from 'react-i18next'
import SectionHeading, { useSectionTitleId } from './SectionHeading'
import { resolveLocalizedText, resolveContentText } from '../cards/CardBase'
// DT-902: Load the shared foundation and this layout's styles.
import '../../../styles/components/modular/sections/SectionShared.css'
import '../../../styles/components/modular/sections/HeaderStackSection.css'

/** Items: { id, title, description }[]. columns: 1 (default) | 2. */
export default function HeaderStackSection ({
  title, titlePath, subtitle, subtitlePath, label, labelPath,
  items = [], columns = 1, style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedTitle = resolveLocalizedText(t, titlePath, title, lang)
  const resolvedSubtitle = resolveLocalizedText(t, subtitlePath, subtitle, lang)
  const resolvedLabel = resolveLocalizedText(t, labelPath, label, lang)
  const titleId = useSectionTitleId(resolvedTitle)

  return (
    <section className='c4-section c4-header-stack' aria-labelledby={titleId} style={style}>
      <div className='c4-section__inner'>
        <SectionHeading id={titleId} title={resolvedTitle} subtitle={resolvedSubtitle} label={resolvedLabel} />
        <div className={`c4-header-stack__grid${columns === 2 ? ' c4-header-stack__grid--two' : ''}`}>
          {items.map(item => {
            const itemTitle = resolveContentText(t, item, ['title', 'heading'], lang)
            const itemDesc = resolveContentText(t, item, ['description', 'text'], lang)
            return (
              <article className='c4-header-stack__card' key={item.id} style={item.style}>
                {itemTitle && <h3 className='c4-header-stack__card-title'>{itemTitle}</h3>}
                {itemDesc && <p className='c4-section__description c4-header-stack__body'>{itemDesc}</p>}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

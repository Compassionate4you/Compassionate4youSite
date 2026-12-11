import { useTranslation } from 'react-i18next'
import SectionHeading, { useSectionTitleId } from './SectionHeading'
import { resolveLocalizedText, resolveContentText } from '../cards/CardBase'
// DT-902: Load the shared foundation and this layout's styles.
import '../../../styles/components/modular/sections/SectionShared.css'
import '../../../styles/components/modular/sections/TimelineSection.css'

/** Items: { id, title, description }[]. Numbering always follows array order. */
export default function TimelineSection ({
  title, titlePath, subtitle, subtitlePath, label, labelPath,
  items = [], style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedTitle = resolveLocalizedText(t, titlePath, title, lang)
  const resolvedSubtitle = resolveLocalizedText(t, subtitlePath, subtitle, lang)
  const resolvedLabel = resolveLocalizedText(t, labelPath, label, lang)
  const titleId = useSectionTitleId(resolvedTitle)

  return (
    <section className='c4-section c4-timeline' aria-labelledby={titleId} style={style}>
      <div className='c4-section__inner'>
        <SectionHeading id={titleId} title={resolvedTitle} subtitle={resolvedSubtitle} label={resolvedLabel} />
        <ol
          className={`c4-timeline__steps${items.length > 5 ? ' c4-timeline__steps--vertical' : ''}`}
          style={{ '--c4-step-count': Math.max(items.length, 1) }}
        >
          {items.map((item, index) => {
            const itemTitle = resolveContentText(t, item, ['title', 'heading'], lang)
            const itemDesc = resolveContentText(t, item, ['description', 'text'], lang)
            return (
              <li className='c4-timeline__step' key={item.id}>
                <span className='c4-timeline__number' aria-hidden='true'>{index + 1}</span>
                {itemTitle && <h3 className='c4-timeline__step-title'>{itemTitle}</h3>}
                {itemDesc && <p className='c4-section__description'>{itemDesc}</p>}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

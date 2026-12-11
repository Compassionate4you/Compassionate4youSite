import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SectionHeading, { useSectionTitleId } from './SectionHeading'
import { resolveLocalizedText } from '../cards/CardBase'
import '../../../styles/components/modular/sections/SectionShared.css'

// DT-902: Restore reference closing copy and translated scheduling/Welcome actions.
export default function PageCallToAction ({
  title,
  titlePath,
  description,
  descriptionPath,
  primaryLabel,
  primaryLabelPath,
  primaryLink = '/schedule',
  homeLabel,
  homeLabelPath,
  homeLink = '/welcome',
  style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedTitle = resolveLocalizedText(t, titlePath, title, lang)
  const resolvedDescription = resolveLocalizedText(t, descriptionPath, description, lang)
  const resolvedPrimaryLabel = resolveLocalizedText(t, primaryLabelPath, primaryLabel, lang)
  const resolvedHomeLabel = resolveLocalizedText(t, homeLabelPath, homeLabel, lang)

  const titleId = useSectionTitleId(resolvedTitle)
  const renderLink = (to, label) => {
    if (!label) return null
    return String(to || '').startsWith('http')
      ? <a href={to} target='_blank' rel='noopener noreferrer'>{label}</a>
      : <Link to={to || '/'}>{label}</Link>
  }
  return (
    <section className='c4-section c4-page-cta' aria-labelledby={titleId} style={style}>
      <div className='c4-section__inner'>
        <SectionHeading id={titleId} title={resolvedTitle} subtitle={resolvedDescription} />
        {resolvedPrimaryLabel && <p>{renderLink(primaryLink, resolvedPrimaryLabel)}</p>}
        {resolvedHomeLabel && <p>{renderLink(homeLink, resolvedHomeLabel)}</p>}
      </div>
    </section>
  )
}

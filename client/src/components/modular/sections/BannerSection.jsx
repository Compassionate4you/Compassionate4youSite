import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { Heart, HeartHandshake, Users } from 'lucide-react'
import CardBody, { resolveLocalizedText } from '../cards/CardBase'
import '../../../styles/components/modular/sections/BannerSection.css'
import { typographyStyle } from '../typographyStyle'

// DT-902: Resolve decorative Welcome icons from stable section identifiers.
const welcomeIcons = {
  'welcome-philosophy': Heart,
  'welcome-caring-since': HeartHandshake,
  'welcome-about': Users,
  'sec-landing-philosophy': Heart,
  'sec-landing-caring': HeartHandshake,
  'sec-landing-about': Users
}

// DT-902: Share icon selection between section and card renderers without matching translated copy.
export function getWelcomeBannerIcon (...identifiers) {
  return identifiers.map(id => Object.hasOwn(welcomeIcons, id) ? welcomeIcons[id] : undefined).find(Boolean)
}

// DT-902 / DT-625: Preserve editable typography over the banner's default centered styles.
// DT-893: now uses the shared rules in ../typographyStyle.

// DT-902: Shared full DT-861 banner, including accessible headings and decorative icon dividers.
export default function BannerSection ({
  title, titlePath, description, descriptionPath, Icon = Heart, typography = {}, style = {}, formatBody = false
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedTitle = resolveLocalizedText(t, titlePath, title, lang)
  const resolvedDescription = resolveLocalizedText(t, descriptionPath, description, lang)
  const titleId = useId()

  return (
    <section className='c4-welcome-banner' style={style} aria-labelledby={resolvedTitle ? titleId : undefined}>
      <div className='c4-welcome-banner__ornament' aria-hidden='true'>
        <span className='c4-welcome-banner__badge'>
          <Icon focusable='false' strokeWidth={1.6} />
        </span>
      </div>
      {resolvedTitle && <h2 className='c4-welcome-banner__title' id={titleId} style={typographyStyle(typography.header)}>{resolvedTitle}</h2>}
      {resolvedDescription && (formatBody
        ? <div className='c4-welcome-banner__description' style={typographyStyle(typography.paragraph || typography.text)}><CardBody text={resolvedDescription} /></div>
        : <p className='c4-welcome-banner__description' style={typographyStyle(typography.text)}>{resolvedDescription}</p>)}
    </section>
  )
}

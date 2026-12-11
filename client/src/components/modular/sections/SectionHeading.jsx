import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { resolveLocalizedText } from '../cards/CardBase'

export default function SectionHeading ({ id, title, titlePath, subtitle, subtitlePath, label, labelPath }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedLabel = resolveLocalizedText(t, labelPath, label, lang)
  const resolvedTitle = resolveLocalizedText(t, titlePath, title, lang)
  const resolvedSubtitle = resolveLocalizedText(t, subtitlePath, subtitle, lang)

  return (
    <header className='c4-section__heading'>
      {resolvedLabel && <p className='c4-section__label'>{resolvedLabel}</p>}
      {resolvedTitle && <h2 id={id} className='c4-section__title'>{resolvedTitle}</h2>}
      {resolvedSubtitle && <p className='c4-section__subtitle'>{resolvedSubtitle}</p>}
    </header>
  )
}

export function useSectionTitleId (title) {
  const id = useId()
  return title ? id : undefined
}

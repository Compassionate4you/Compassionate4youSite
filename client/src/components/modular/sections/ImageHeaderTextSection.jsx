// DT-622 DT-625 Sprint 8
// Preston Ball
// Modular section layout displaying hero image, section title, body description, and optional CTA button with left/right toggle

import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { resolveContentText } from '../cards/CardBase'
import resolveImageUrl from '../resolveImageUrl'
import '../../../styles/components/modular/sections/ImageHeaderTextSection.css'
// DT-893: shared formatting rules (untouched defaults ignored, bold can be turned off)
import { typographyStyle } from '../typographyStyle'

export default function ImageHeaderTextSection ({
  config,
  content = {},
  style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const data = content || config?.content || {}
  const header = resolveContentText(t, data, ['header', 'title'], lang, config?.title)
  const text = resolveContentText(t, data, ['text', 'paragraph'], lang)
  const imageUrl = resolveImageUrl(data.imageUrl || '')
  const imageAlt = resolveContentText(t, data, ['imageAlt'], lang) || header || t('common.sectionImage', { defaultValue: 'Section image' })
  const buttonText = resolveContentText(t, data, ['buttonText'], lang)
  const buttonLink = data.buttonLink || ''
  // DT-625 Sprint 8 - Preston Ball: Support image on left or right
  const imagePosition = data.imagePosition || 'left'

  // DT-625 Sprint 8 - Preston Ball: Resolve optional typography styles
  const typography = data.typography || {}
  const headerTypography = typography.header || {}
  const textTypography = typography.text || {}

  const headerStyle = typographyStyle(headerTypography)

  const textStyle = typographyStyle(textTypography)

  return (
    <section className="modular-image-header-text-section" style={style}>
      <div className={`modular-image-header-text-section__inner ${imagePosition === 'right' ? 'modular-image-header-text-section__inner--reverse' : ''}`}>
        {imageUrl && (
          <div className="modular-image-header-text-section__image-col">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="modular-image-header-text-section__img"
              loading="lazy"
            />
          </div>
        )}
        <div className="modular-image-header-text-section__content-col">
          {header && (
            <h2 className="modular-image-header-text-section__title" style={headerStyle}>
              {header}
            </h2>
          )}
          {text && (
            <p className="modular-image-header-text-section__text" style={textStyle}>
              {text}
            </p>
          )}
          {buttonText && buttonLink && (
            buttonLink.startsWith('http') ? (
              <a
                href={buttonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="modular-image-header-text-section__cta"
              >
                {buttonText}
              </a>
            ) : (
              <Link
                to={buttonLink}
                className="modular-image-header-text-section__cta"
              >
                {buttonText}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  )
}

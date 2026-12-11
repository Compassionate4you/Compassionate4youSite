// DT-622 Sprint 8
// Preston Ball
// Modular Google Maps section component embedding interactive map and directions

import React from 'react'
import { useTranslation } from 'react-i18next'
import { MapPin } from 'lucide-react'
import { resolveContentText } from '../cards/CardBase'
import '../../../styles/components/modular/sections/MapSection.css'

// DT-902: Allow the Welcome reference map to omit its heading and localize directions text.
export default function MapSection ({
  config,
  content = {},
  style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const data = content || config?.content || {}
  const header = resolveContentText(t, data, ['header', 'title'], lang, config?.title) || t('map.defaultTitle', { defaultValue: 'Our Location' })
  const mapAddress = resolveContentText(t, data, ['mapAddress'], lang) || '1501 N Broadway, Ste 350A/B, Walnut Creek, CA 94596'
  const embedUrl = data.embedUrl || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3148.6!2d-122.0651!3d37.9101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808561234567890%3A0xabcdef!2s1501+N+Broadway+Ste+350%2C+Walnut+Creek%2C+CA+94596!5e0!3m2!1sen!2sus!4v1700000000000'
  const directionsUrl = data.directionsUrl || 'https://www.google.com/maps/dir/?api=1&destination=1501+N+Broadway+Ste+350,+Walnut+Creek,+CA+94596'
  const directionsText = resolveContentText(t, data, ['directionsText'], lang) || t('map.getDirections', { defaultValue: 'Get Directions' })

  return (
    <section className="modular-map-section" style={style}>
      <div className="modular-map-section__inner">
        {!data.hideHeading && header && (
          <h2 className="modular-map-section__title">
            {header}
          </h2>
        )}
        {mapAddress && (
          <p className="modular-map-section__address">
            {mapAddress}
          </p>
        )}

        {data.phone && (
          <p className="modular-map-section__phone">
            {data.phone}
          </p>
        )}

        <div className="modular-map-section__embed">
          <iframe
            title={header || t('map.iframeTitle', { defaultValue: 'Office Location Map' })}
            src={embedUrl}
            className="modular-map-section__iframe"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        {directionsUrl && (
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="modular-map-section__directions"
          >
            <MapPin size={18} aria-hidden="true" />
            {directionsText}
          </a>
        )}
      </div>
    </section>
  )
}

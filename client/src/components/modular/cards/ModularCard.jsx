// DT-903 DT-922 Sprint 9
// PBall
// Card interpreter dispatching layouts and resolving direct element colors for light/dark themes

import { useTranslation } from 'react-i18next'
import { resolveContentText } from './CardBase'
import BannerSection from '../sections/BannerSection'
import ImageCard from './ImageCard'
import PhotoTextCard from './PhotoTextCard'
import HeaderParagraphCard from './HeaderParagraphCard'
import HeaderSymbolCard from './HeaderSymbolCard'
import { resolveElementColor, ensureReadableTextColor } from '../../admin/content/ColorEditor'

// DT-902: Welcome paragraph cards can render the shared banner without changing other layouts.
export default function ModularCard ({ card, theme = 'light', colorSource = 'cms', BannerIcon }) {
  const { t, i18n } = useTranslation()
  if (!card) return null

  const content = card.content || {}
  const colors = content.colors || card.colors || {}
  const lang = i18n.language || 'en'

  // DT-902: Global mode ignores stored card colours without changing CMS defaults.
  // DT-922 Sprint 9 - PBall: Resolve colors stored directly within the card element when colorSource is 'cms'
  let customStyles
  if (colorSource === 'global') {
    customStyles = {
      '--card-bg': 'var(--color-white)',
      '--card-header': 'var(--color-white-text)',
      '--card-text': 'var(--color-white-text)'
    }
  } else {
    const resolvedCardBg = resolveElementColor(colors.backgroundColor, theme, theme === 'dark' ? '#1e293b' : '#ffffff')
    const resolvedCardHeader = ensureReadableTextColor(
      resolveElementColor(colors.headerColor, theme, theme === 'dark' ? '#f8fafc' : '#0f172a'),
      resolvedCardBg
    )
    const resolvedCardText = ensureReadableTextColor(
      resolveElementColor(colors.textColor, theme, theme === 'dark' ? '#cbd5e1' : '#334155'),
      resolvedCardBg
    )
    customStyles = {
      '--card-bg': resolvedCardBg,
      '--card-header': resolvedCardHeader,
      '--card-text': resolvedCardText
    }
  }

  const commonProps = {
    header: resolveContentText(t, content, ['header', 'title'], lang, resolveContentText(t, card, ['header', 'title'], lang)),
    paragraph: resolveContentText(t, content, ['paragraph', 'text'], lang, resolveContentText(t, card, ['paragraph', 'text'], lang)),
    imageUrl: content.imageUrl ?? card.imageUrl,
    imageAlt: resolveContentText(t, content, ['imageAlt'], lang, resolveContentText(t, card, ['imageAlt'], lang)),
    symbol: content.symbol || content.iconName || card.symbol,
    alignment: content.alignment || content.facing || card.alignment || 'left',
    // DT-625 Sprint 8 - Preston Ball: Forward typography configuration to cards
    typography: content.typography || card.typography || {},
    style: customStyles
  }

  const layout = card.layout || card.layoutType || 'HEADER_PARAGRAPH'

  // DT-902: Restrict banners to paragraph cards within recognized Welcome sections.
  if (BannerIcon && ['HEADER_PARAGRAPH', 'HEADER_TEXT_BOX'].includes(layout)) {
    return (
      <BannerSection
        title={commonProps.header}
        description={commonProps.paragraph}
        Icon={BannerIcon}
        typography={commonProps.typography}
        style={commonProps.style}
        formatBody
      />
    )
  }

  switch (layout) {
    case 'PHOTO_TEXT_CARD':
    case 'PHOTO_TEXT':
      return (
        <PhotoTextCard
          header={commonProps.header}
          paragraph={commonProps.paragraph}
          imageUrl={commonProps.imageUrl}
          imageAlt={commonProps.imageAlt}
          imagePosition={content.imagePosition || commonProps.alignment}
          typography={commonProps.typography}
          style={commonProps.style}
        />
      )
    case 'IMAGE_FULL_WIDTH':
    case 'IMAGE_CARD':
    case 'FULL_WIDTH_SPLIT':
      return <ImageCard {...commonProps} />
    case 'HEADER_SYMBOL':
    case 'HEADER_VECTOR_GRAPHIC':
      return <HeaderSymbolCard {...commonProps} />
    case 'HEADER_PARAGRAPH':
    case 'HEADER_TEXT_BOX':
    default:
      return <HeaderParagraphCard {...commonProps} />
  }
}

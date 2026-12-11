import HeroSection from './HeroSection'
import '../../../styles/components/modular/sections/WelcomeHeroSection.css'

// DT-902: Isolate Welcome's screenshot proportions while sharing language and photo behavior.
export default function WelcomeHeroSection ({
  title,
  titlePath,
  description,
  descriptionPath,
  imageUrl,
  imageAlt,
  imageAltPath,
  style = {}
}) {
  return (
    <HeroSection
      className='c4-welcome-hero'
      variant='split'
      title={title}
      titlePath={titlePath}
      description={description}
      descriptionPath={descriptionPath}
      imageUrl={imageUrl}
      imageAlt={imageAlt}
      imageAltPath={imageAltPath}
      showLanguageSelector
      style={style}
    />
  )
}

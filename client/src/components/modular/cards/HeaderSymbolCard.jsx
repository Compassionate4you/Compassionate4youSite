// DT-875 DT-622 Sprint 9
// PBall
// Modular header symbol card component supporting expanded Lucide icon set, optional description, and alignment

import React from 'react'
import { useTranslation } from 'react-i18next'
import {
  Accessibility,
  Activity,
  Apple,
  Award,
  Bandage,
  Bone,
  BriefcaseMedical,
  CalendarDays,
  Check,
  Church,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Coins,
  Cross,
  Droplets,
  FileCheck,
  FlaskConical,
  GraduationCap,
  HandHelping,
  Heart,
  HeartHandshake,
  HeartPulse,
  Home,
  House,
  Languages,
  Phone,
  Pill,
  Shield,
  ShieldCheck,
  Smile,
  Speech,
  Star,
  Stethoscope,
  TestTube,
  TrendingUp,
  Users,
  Wind
} from 'lucide-react'
import CardBody, { resolveLocalizedText } from './CardBase'
import '../../../styles/components/modular/cards/HeaderSymbolCard.css'
// DT-893: shared formatting rules (untouched defaults ignored, bold can be turned off)
import { typographyStyle } from '../typographyStyle'

const ICONS = {
  accessibility: Accessibility,
  activity: Activity,
  apple: Apple,
  award: Award,
  bandage: Bandage,
  bone: Bone,
  briefcasemedical: BriefcaseMedical,
  calendardays: CalendarDays,
  check: Check,
  church: Church,
  clipboardcheck: ClipboardCheck,
  clipboardlist: ClipboardList,
  clock: Clock,
  coins: Coins,
  cross: Cross,
  droplets: Droplets,
  filecheck: FileCheck,
  flaskconical: FlaskConical,
  graduationcap: GraduationCap,
  handhelping: HandHelping,
  heart: Heart,
  hearthandshake: HeartHandshake,
  heartpulse: HeartPulse,
  home: Home,
  house: House,
  languages: Languages,
  phone: Phone,
  pill: Pill,
  shield: Shield,
  shieldcheck: ShieldCheck,
  smile: Smile,
  speech: Speech,
  star: Star,
  stethoscope: Stethoscope,
  testtube: TestTube,
  trendingup: TrendingUp,
  users: Users,
  wind: Wind
}

export const SYMBOL_NAMES = Object.keys(ICONS)

export default function HeaderSymbolCard ({
  header,
  headerPath,
  paragraph,
  paragraphPath,
  symbol,
  alignment = 'center',
  typography = {},
  style = {}
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const resolvedHeader = resolveLocalizedText(t, headerPath, header, lang)
  const resolvedParagraph = resolveLocalizedText(t, paragraphPath, paragraph, lang)

  const Icon = typeof symbol === 'string' ? ICONS[symbol.toLowerCase()] : null
  const alignClass = `card--align-${alignment || 'center'}`
  const headerTypo = typography.header || {}
  const textTypo = typography.paragraph || typography.text || {}
  const headerStyle = typographyStyle(headerTypo)
  const textStyle = typographyStyle(textTypo)

  return (
    <article className={`card--symbol ${alignClass}`} style={style}>
      <div className="card__symbol" aria-hidden="true">
        {Icon ? <Icon size={32} /> : <span>{symbol || '✦'}</span>}
      </div>
      {resolvedHeader && <h3 style={headerStyle}>{resolvedHeader}</h3>}
      {resolvedParagraph && (
        <div style={textStyle}>
          <CardBody text={resolvedParagraph} />
        </div>
      )}
    </article>
  )
}

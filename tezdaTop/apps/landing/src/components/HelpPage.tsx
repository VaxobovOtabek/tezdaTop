import React, { useState } from 'react';
import { LanguageSwitcher, YaqinTopLogo, useTranslation } from '@yaqintop/ui';
import {
  ArrowLeft,
  Calendar,
  Check,
  Code2,
  Copy,
  CreditCard,
  HandHeart,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
  Sparkles,
  Sun,
  Moon,
  Users,
} from 'lucide-react';

interface HelpPageProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigateHome: () => void;
}

const DONATION_CARD = '8600 4929 8985 6048';
const DONATION_OWNER = 'Vaxobov O.';
const AUTHOR_PHONE = '+998 70 553 30 31';
const AUTHOR_TELEGRAM = 'https://t.me/+qDPSgjb8uhxjYzc6';

const HELP_COPY = {
  uz: {
    badgeHeader: 'Loyihaga yordam',
    toggleTheme: 'Mavzuni almashtirish',
    homeBtn: 'Bosh sahifa',
    ecosystemBadge: 'YaqinTop ekotizimi',
    heroTitle: 'Loyihani birgalikda rivojlantiramiz',
    heroDesc:
      'YaqinTop — O‘zbekistondagi mahalliy do‘konlar, dorixonalar va xizmatlarni tez hamda qulay topish platformasi. Ushbu loyiha jamoatchilik va fidoyi insonlar ko‘magida yanada kuchayib bormoqda.',
    startDateLabel: 'Loyiha boshlangan vaqti:',
    startDateValue: '2025-yil, Yanvar',
    callTitle: 'Loyiha uchun yordam chaqirish',
    callDesc:
      'Platformani yanada tezroq va sifatliroq qilish uchun quyidagi yo‘nalishlarda ko‘ngilli mutaxassislar va hamkorlarni taklif qilamiz:',
    callItems: [
      'Frontend, Backend va mobil dasturlash bo‘yicha dasturchilar',
      'Hududlardagi do‘kon va dorixonalar ma’lumotlarini yangilovchilar',
      'Foydalanuvchi tajribasini (UX) yaxshilash bo‘yicha fikr va takliflar',
    ],
    contribTitle: 'O‘z hissangizni qo‘shing',
    contribDesc:
      'Har bir kichik yordam loyihaning rivojiga katta turtki beradi. Siz quyidagi usullar bilan o‘z hissangizni qo‘shishingiz mumkin:',
    contribItems: [
      'YaqinTop haqida do‘stlaringiz va yaqinlaringizga ulashing',
      'Xatolik topsangiz yoki yangi g‘oya bo‘lsa, avtorga xabar bering',
      'Server va infratuzilma xarajatlari uchun ixtiyoriy donat qiling',
    ],
    donateBadge: 'Donat (Ixtiyoriy qo‘llab-quvvatlash)',
    donateTitle: 'Loyihani moliyaviy qo‘llab-quvvatlash',
    donateDesc:
      'Yig‘ilgan mablag‘lar serverlar, xaritalar API va platformani doimiy ishlab turishini ta’minlashga sarflanadi.',
    cardLabel: 'Karta raqami (Uzcard / Humo)',
    copied: 'Nusxalandi',
    copy: 'Nusxalash',
    contactBadge: 'Avtor bilan bog‘lanish',
    contactTitle: 'Savol va takliflar uchun',
    contactDesc:
      'Hamkorlik, texnik yordam yoki loyiha bo‘yicha har qanday savollar bilan to‘g‘ridan-to‘g‘ri bog‘lanishingiz mumkin.',
    phoneLabel: 'Telefon raqam',
    callAction: 'Qo‘ng‘iroq qilish →',
    telegramLabel: 'Telegram',
    telegramTitle: 'Telegram guruhga o‘tish',
    telegramAction: 'Yozish →',
  },
  ru: {
    badgeHeader: 'Помощь проекту',
    toggleTheme: 'Переключить тему',
    homeBtn: 'Главная',
    ecosystemBadge: 'Экосистема YaqinTop',
    heroTitle: 'Развиваем проект вместе',
    heroDesc:
      'YaqinTop — платформа для быстрого и удобного поиска местных магазинов, аптек и услуг в Узбекистане. Проект развивается при поддержке сообщества и неравнодушных людей.',
    startDateLabel: 'Дата запуска проекта:',
    startDateValue: 'Январь 2025 г.',
    callTitle: 'Призыв о помощи проекту',
    callDesc:
      'Чтобы сделать платформу быстрее и качественнее, мы приглашаем волонтёров, специалистов и партнёров по следующим направлениям:',
    callItems: [
      'Разработчики по Frontend, Backend и мобильной разработке',
      'Специалисты по обновлению данных о магазинах и аптеках в регионах',
      'Идеи и предложения по улучшению пользовательского опыта (UX)',
    ],
    contribTitle: 'Внесите свой вклад',
    contribDesc:
      'Любая небольшая помощь даёт большой импульс развитию проекта. Вы можете поддержать нас следующими способами:',
    contribItems: [
      'Расскажите о YaqinTop друзьям и близким',
      'Если нашли ошибку или есть идея — сообщите автору',
      'Сделайте добровольный донат на серверы и инфраструктуру',
    ],
    donateBadge: 'Донат (Добровольная поддержка)',
    donateTitle: 'Финансовая поддержка проекта',
    donateDesc:
      'Собранные средства направляются на оплату серверов, API карт и поддержание стабильной работы платформы.',
    cardLabel: 'Номер карты (Uzcard / Humo)',
    copied: 'Скопировано',
    copy: 'Копировать',
    contactBadge: 'Связь с автором',
    contactTitle: 'Для вопросов и предложений',
    contactDesc:
      'Вы можете связаться напрямую по вопросам сотрудничества, технической помощи или любым предложениям по проекту.',
    phoneLabel: 'Номер телефона',
    callAction: 'Позвонить →',
    telegramLabel: 'Telegram',
    telegramTitle: 'Перейти в Telegram-группу',
    telegramAction: 'Написать →',
  },
  en: {
    badgeHeader: 'Support the project',
    toggleTheme: 'Toggle theme',
    homeBtn: 'Home',
    ecosystemBadge: 'YaqinTop ecosystem',
    heroTitle: 'Growing the project together',
    heroDesc:
      'YaqinTop is a platform for fast and convenient discovery of local stores, pharmacies, and services in Uzbekistan. The project continues to grow with the support of the community and dedicated contributors.',
    startDateLabel: 'Project started:',
    startDateValue: 'January 2025',
    callTitle: 'Call for project help',
    callDesc:
      'To make the platform faster and better, we invite volunteer specialists and partners in the following areas:',
    callItems: [
      'Frontend, Backend, and mobile developers',
      'Contributors to keep local store and pharmacy data up to date',
      'Feedback and suggestions to improve the user experience (UX)',
    ],
    contribTitle: 'Make your contribution',
    contribDesc:
      'Every small contribution gives a big boost to the project. You can help in the following ways:',
    contribItems: [
      'Share YaqinTop with your friends and family',
      'Report bugs or share new ideas directly with the author',
      'Make an optional donation to cover server and infrastructure costs',
    ],
    donateBadge: 'Donate (Optional support)',
    donateTitle: 'Financial support for the project',
    donateDesc:
      'Funds raised are used for servers, map APIs, and keeping the platform running smoothly.',
    cardLabel: 'Card number (Uzcard / Humo)',
    copied: 'Copied',
    copy: 'Copy',
    contactBadge: 'Contact the author',
    contactTitle: 'Questions & suggestions',
    contactDesc:
      'Feel free to reach out directly regarding partnerships, technical support, or any ideas for the project.',
    phoneLabel: 'Phone number',
    callAction: 'Call →',
    telegramLabel: 'Telegram',
    telegramTitle: 'Join Telegram group',
    telegramAction: 'Message →',
  },
} as const;

export function HelpPage({
  isDarkMode,
  onToggleDarkMode,
  onNavigateHome,
}: HelpPageProps) {
  const { lang } = useTranslation();
  const copy = HELP_COPY[lang as keyof typeof HELP_COPY] ?? HELP_COPY.uz;
  const [copiedCard, setCopiedCard] = useState(false);

  const handleCopyCard = async () => {
    try {
      await navigator.clipboard.writeText(DONATION_CARD.replace(/\s+/g, ''));
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9F8] dark:bg-[#0B0F0D] text-[#111827] dark:text-[#F3F4F6] transition-colors duration-300 font-sans selection:bg-[#116B50] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/85 dark:bg-[#0B0F0D]/85 backdrop-blur-xl border-b border-gray-200/80 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <div className="h-8 flex items-center [&>svg]:h-8 [&>svg]:w-auto [&_svg]:max-h-8">
                <YaqinTopLogo size="sm" />
              </div>
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#116B50]/10 text-[#116B50] dark:bg-[#10B981]/15 dark:text-[#10B981]">
              <Heart className="w-3.5 h-3.5" />
              {copy.badgeHeader}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={copy.toggleTheme}
              className="p-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#141A17] text-gray-600 dark:text-gray-300 hover:border-[#116B50] dark:hover:border-[#10B981] transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#116B50] hover:bg-[#0D5640] text-white shadow-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.homeBtn}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-12">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#116B50] via-[#0E5942] to-[#083B2C] text-white p-7 sm:p-12 shadow-xl">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#10B981]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs sm:text-sm font-medium border border-white/20">
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>{copy.ecosystemBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {copy.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-emerald-50/90 leading-relaxed">
              {copy.heroDesc}
            </p>

            {/* Project Start Date Badge */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/15">
                <Calendar className="w-4 h-4 text-emerald-300" />
                <span className="text-xs sm:text-sm text-emerald-100">
                  {copy.startDateLabel}{' '}
                  <strong className="text-white font-semibold">{copy.startDateValue}</strong>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Call for Help & Contribute Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Yordam chaqirish */}
          <div className="rounded-3xl bg-white dark:bg-[#141A17] border border-gray-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#116B50]/10 dark:bg-[#10B981]/15 flex items-center justify-center text-[#116B50] dark:text-[#10B981]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">Loyiha uchun yordam</h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                Platformani yanada tezroq va sifatliroq qilish uchun quyidagi yo‘nalishlarda
                ko‘ngilli mutaxassislar va hamkorlarni taklif qilamiz:
              </p>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-3">
                <Code2 className="w-5 h-5 text-[#116B50] dark:text-[#10B981] shrink-0 mt-0.5" />
                <span>Frontend, Backend va mobil dasturlash bo‘yicha dasturchilar</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#116B50] dark:text-[#10B981] shrink-0 mt-0.5" />
                <span>Hududlardagi do‘kon va dorixonalar ma’lumotlarini yangilovchilar</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#116B50] dark:text-[#10B981] shrink-0 mt-0.5" />
                <span>Foydalanuvchi tajribasini (UX) yaxshilash bo‘yicha fikr va takliflar</span>
              </li>
            </ul>
          </div>

          {/* O'z hissangizni qo'shing */}
          <div className="rounded-3xl bg-white dark:bg-[#141A17] border border-gray-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/15 flex items-center justify-center text-[#116B50] dark:text-[#10B981]">
              <HandHeart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">{copy.contribTitle}</h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                {copy.contribDesc}
              </p>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-3">
                <Share2 className="w-5 h-5 text-[#116B50] dark:text-[#10B981] shrink-0 mt-0.5" />
                <span>{copy.contribItems[0]}</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#116B50] dark:text-[#10B981] shrink-0 mt-0.5" />
                <span>{copy.contribItems[1]}</span>
              </li>
              <li className="flex items-start gap-3">
                <Heart className="w-5 h-5 text-[#116B50] dark:text-[#10B981] shrink-0 mt-0.5" />
                <span>{copy.contribItems[2]}</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Donation & Author Contact Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Donat qilish uchun karta raqami */}
          <div className="rounded-3xl bg-white dark:bg-[#141A17] border border-gray-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#116B50]/10 dark:bg-[#10B981]/15 text-[#116B50] dark:text-[#10B981] text-xs font-semibold">
                <CreditCard className="w-3.5 h-3.5" />
                {copy.donateBadge}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">{copy.donateTitle}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {copy.donateDesc}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F7F9F8] dark:bg-[#0B0F0D] border border-gray-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
                  {copy.cardLabel}
                </p>
                <p className="mt-1 text-xl sm:text-2xl font-mono font-bold tracking-wider text-[#111827] dark:text-white">
                  {DONATION_CARD}
                </p>
                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-300">
                  {DONATION_OWNER}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCard}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#116B50] hover:bg-[#0D5640] text-white transition-colors shrink-0"
              >
                {copiedCard ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{copy.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{copy.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Avtor bilan bog'lanish */}
          <div className="rounded-3xl bg-white dark:bg-[#141A17] border border-gray-200/80 dark:border-white/10 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#116B50]/10 dark:bg-[#10B981]/15 text-[#116B50] dark:text-[#10B981] text-xs font-semibold">
                <Phone className="w-3.5 h-3.5" />
                {copy.contactBadge}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">{copy.contactTitle}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {copy.contactDesc}
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${AUTHOR_PHONE.replace(/\s+/g, '')}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-[#F7F9F8] dark:bg-[#0B0F0D] border border-gray-200 dark:border-white/10 hover:border-[#116B50] dark:hover:border-[#10B981] transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#116B50]/10 dark:bg-[#10B981]/15 flex items-center justify-center text-[#116B50] dark:text-[#10B981]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{copy.phoneLabel}</p>
                    <p className="font-semibold text-base group-hover:text-[#116B50] dark:group-hover:text-[#10B981] transition-colors">
                      {AUTHOR_PHONE}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#116B50] dark:text-[#10B981]">
                  {copy.callAction}
                </span>
              </a>

              <a
                href={AUTHOR_TELEGRAM}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#F7F9F8] dark:bg-[#0B0F0D] border border-gray-200 dark:border-white/10 hover:border-[#116B50] dark:hover:border-[#10B981] transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#116B50]/10 dark:bg-[#10B981]/15 flex items-center justify-center text-[#116B50] dark:text-[#10B981]">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{copy.telegramLabel}</p>
                    <p className="font-semibold text-base group-hover:text-[#116B50] dark:group-hover:text-[#10B981] transition-colors">
                      {copy.telegramTitle}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#116B50] dark:text-[#10B981]">
                  {copy.telegramAction}
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

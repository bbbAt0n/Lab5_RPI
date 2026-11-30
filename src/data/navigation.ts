export type AccentTone = 'teal' | 'amber';

export interface NavSection {
  id: string;
  label: string;
  path: string;
  index: string;
  description: string;
}

export interface StepCardItem {
  number: string;
  title: string;
}

export interface AccentDotItem {
  id: string;
  label: string;
  tone: AccentTone;
  cardNumber: string;
  cardTagline: string;
}

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'start',
    label: 'Старт',
    path: '/',
    index: '01',
    description:
      'Исследуйте возможности, находите вдохновение и выбирайте то, что подходит именно вам.',
  },
  {
    id: 'catalog',
    label: 'Каталог',
    path: '/catalog',
    index: '02',
    description:
      'Раздел «Каталог» подготовлен для переключения навигации. Здесь будет размещена витрина продуктов и решений.',
  },
  {
    id: 'solutions',
    label: 'Решения',
    path: '/solutions',
    index: '03',
    description:
      'Раздел «Решения» подготовлен для переключения навигации. Здесь будут описаны готовые сценарии применения.',
  },
  {
    id: 'cases',
    label: 'Кейсы',
    path: '/cases',
    index: '04',
    description:
      'Раздел «Кейсы» подготовлен для переключения навигации. Здесь будут собраны примеры реализованных проектов.',
  },
  {
    id: 'team',
    label: 'Команда',
    path: '/team',
    index: '05',
    description:
      'Раздел «Команда» подготовлен для переключения навигации. Здесь будет представлена информация об участниках.',
  },
  {
    id: 'contact',
    label: 'Связаться',
    path: '/contact',
    index: '06',
    description:
      'Раздел «Связаться» подготовлен для переключения навигации. Здесь будет размещена форма обратной связи и контакты.',
  },
];

export const HERO_CONTENT = {
  eyebrow: 'ИДЕИ И ВОЗМОЖНОСТИ',
  titleLines: ['Новый взгляд', 'на привычные вещи'],
  description:
    'Исследуйте возможности, находите вдохновение и выбирайте то, что подходит именно вам.',
  ctaLabel: 'Подробнее',
  variantLabel: 'ВАРИАНТ 02 / 30',
} as const;

export const ACCENT_DOT_CARDS: AccentDotItem[] = [
  {
    id: 'amber-accent',
    label: 'Тёплый акцент: вдохновляйте',
    tone: 'amber',
    cardNumber: '02',
    cardTagline: 'ВДОХНОВЛЯЙТЕ',
  },
  {
    id: 'teal-accent',
    label: 'Бирюзовый акцент: создавайте',
    tone: 'teal',
    cardNumber: '01',
    cardTagline: 'СОЗДАВАЙТЕ',
  },
];

export const STEP_CARDS: StepCardItem[] = [
  { number: '01', title: 'Идея' },
  { number: '02', title: 'Подход' },
  { number: '03', title: 'Результат' },
];

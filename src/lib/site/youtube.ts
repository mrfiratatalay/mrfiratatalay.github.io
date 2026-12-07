import type { Locale } from '../i18n/locales.ts';

export interface Lesson {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  /** Ekran sayısı (labdaki sunumun uzunluğu). */
  screens: number;
  /** public/ altındaki lab kopyasının adresi; ilk ekrandan açılır. */
  href: string;
}

export interface Playlist {
  slug: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  lessons: readonly Lesson[];
}

/**
 * YouTube klasöründeki oynatma listeleri. Her dersin lab kopyası
 * `public/youtube/<liste>/<ders>/` klasöründedir; YOUTUBE deposunda
 * `npm run portfolyo` komutuyla güncellenir.
 */
export const playlists = [
  {
    slug: 'yapay-zekayi-anlamak',
    name: { tr: 'Yapay Zekâyı Anlamak', en: 'Understanding AI' },
    description: {
      tr: 'Yapay zekânın nasıl çalıştığını el çizimi bir tahtada, adım adım anlattığım ders serisi.',
      en: 'A lesson series, in Turkish, explaining how AI works step by step on a hand-drawn whiteboard.',
    },
    lessons: [
      {
        title: { tr: 'Ders 1: Yapay zekâ nasıl çalışır?', en: 'Lesson 1: How does AI work?' },
        description: {
          tr: 'Network, training, context ve halüsinasyon. Boşluk tuşu ya da sağ alttaki oklarla ilerle.',
          en: 'Networks, training, context and hallucination. Move on with the space bar or the arrows in the corner.',
        },
        screens: 37,
        href: '/youtube/yapay-zekayi-anlamak/ders-01/',
      },
    ],
  },
] as const satisfies readonly Playlist[];

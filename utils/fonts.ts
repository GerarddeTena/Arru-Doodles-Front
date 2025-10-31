import {Nunito, Caveat, Inter} from 'next/font/google';

export const caveat = Caveat({
  weight: ["400", "700"],
  subsets:['cyrillic', "cyrillic-ext", "latin", "latin-ext"],
  display: 'swap',
  preload: true,
  fallback: ['sans-serif'],
});

export const nunito = Nunito({
  weight: ["200", "300", "400"],
  display: 'swap',
  preload: true,
  subsets:['cyrillic', "cyrillic-ext", "latin", "latin-ext", "vietnamese"],
  fallback: ['sans-serif'],
});

export const inter = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: 'swap',
  preload: true,
  subsets: ["cyrillic", "cyrillic-ext", "latin", "latin-ext", "vietnamese", "greek", "greek-ext"]
})


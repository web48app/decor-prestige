/* Dane SEO dla podstron — używane przez komponent <Seo /> i skrypt po buildzie
   (scripts/prerender-meta.mjs), który tworzy osobne pliki HTML dla każdej podstrony. */

export const SITE_URL = 'https://www.decor-prestige.pl';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const pages = {
  '/': {
    title: 'DECOR-PRESTIGE | Zasłony, firany i rolety na miarę – Tarnów',
    description:
      'Zasłony, firany, rolety, plisy i karnisze szyte na miarę. Salon w Tarnowie, doradztwo, szycie i montaż na terenie całej Polski. Umów wizytę i pomiar.',
  },
  '/produkty': {
    title: 'Produkty – zasłony, tkaniny, rolety, plisy, karnisze | DECOR-PRESTIGE',
    description:
      'Zasłony i firany w systemie wave, tkaniny dekoracyjne, rolety rzymskie i austriackie, plisy, karnisze oraz dodatki dekoracyjne – szyte na miarę przez DECOR-PRESTIGE.',
  },
  '/realizacje': {
    title: 'Realizacje – dekoracje okien u naszych klientów | DECOR-PRESTIGE',
    description:
      'Zobacz nasze realizacje: zasłony i firany wave, rolety rzymskie, karnisze łukowe i dekoracje okien na poddaszu. Zdjęcia z montaży DECOR-PRESTIGE.',
  },
  '/polityka-prywatnosci': {
    title: 'Polityka prywatności | DECOR-PRESTIGE',
    description:
      'Polityka prywatności strony DECOR-PRESTIGE: administrator danych, cel i zakres przetwarzania danych z formularza kontaktowego, Twoje prawa, pliki cookies.',
  },
  '/kontakt': {
    title: 'Kontakt – salon DECOR-PRESTIGE, Tarnów, ul. Brama Pilzneńska 5',
    description:
      'Odwiedź salon DECOR-PRESTIGE w Tarnowie (ul. Brama Pilzneńska 5) lub zadzwoń: 660 894 784. Umów wizytę pomiarowo-doradczą w swoim domu.',
  },
};

export const notFound = {
  title: 'Nie znaleziono strony | DECOR-PRESTIGE',
  description: 'Strona, której szukasz, nie istnieje.',
};

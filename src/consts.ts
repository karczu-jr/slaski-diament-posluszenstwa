export const SITE = {
  // Adres strony – używany w linkach kanonicznych, mapie strony i podglądach przy udostępnianiu.
  URL: "https://slaskidiamentposluszenstwa.pl",
  TITLE: "Śląski Diament Posłuszeństwa",
  DESCRIPTION:
    "Śląski Diament Posłuszeństwa – zawody Obedience na Śląsku. Terminy, zapisy, wyniki i aktualności.",
  EMAIL: "zawody@slaskieobi.pl",
};

export const BLOG = {
  TITLE: "Newsy",
  DESCRIPTION:
    "Aktualności, ogłoszenia i wyniki zawodów Obedience Śląski Diament Posłuszeństwa.",
};

export const PROJECTS = {
  TITLE: "Zawody",
  DESCRIPTION:
    "Wszystkie edycje zawodów Obedience Śląski Diament Posłuszeństwa – terminy, miejsca, zapisy i wyniki.",
};

export const ABOUT = {
  TITLE: "O nas",
  DESCRIPTION:
    "Kto organizuje Śląski Diament Posłuszeństwa – zawody Obedience na Śląsku dla klas 0–3.",
};

export const CONTACT = {
  TITLE: "Kontakt",
  DESCRIPTION:
    "Napisz do organizatorów Śląskiego Diamentu Posłuszeństwa – pytania o zapisy, klasy i zawody Obedience.",
};

// Profile w mediach społecznościowych – pokazują się w stopce.
// Dodaj prawdziwe adresy, np. { NAME: "Facebook", HREF: "https://www.facebook.com/..." }
export const SOCIALS: { NAME: string; HREF: string }[] = [
  { NAME: "Facebook", HREF: "https://www.facebook.com/profile.php?id=61590471811390" },
];

// Messenger – czat z naszym profilem na Facebooku
export const MESSENGER = "https://m.me/61590471811390";

// Google Analytics 4 – identyfikator usługi w postaci "G-XXXXXXXXXX" (Analytics → Administracja → Strumienie danych).
// Pusty = brak analityki i brak banera cookies. Po wpisaniu: baner zgody (TermsFeed) i GA4 dopiero po akceptacji.
export const ANALYTICS = {
  GA_ID: "G-N2Y2HYH88Z",
};

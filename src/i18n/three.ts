/**
 * The three results (found, answered, booked) and the four sector doors, in every homepage language.
 * English comes from src/content/data/service-pages.ts. Service and sector pages are in English, so links go there.
 * Swahili, French, Spanish, German and Polish were translated for Golive and should be read by a fluent speaker.
 */
import { servicePages, SERVICE_ORDER, SECTOR_DOORS, type ServiceKey } from '../content/data/service-pages';
import type { Lang } from './home';

export interface Three {
  title: string;
  sub: string;
  paid: string; // "paid partly on results" line under the three cards' heading
  results: [string, string, string]; // menu and card titles, in SERVICE_ORDER
  lines: [string, string, string];
  bullets: [string[], string[], string[]];
  more: string; // link label on each card
  doorsTitle: string;
  doorsSub: string;
  doors: { t: string; d: string }[]; // education, healthcare, financial-institutions, ngo
  footerServices: string;
}

const en: Three = {
  title: 'Be found. Be answered. Be booked.',
  sub: 'Three results, three services, one team. Start with the one you need most. Every service is scoped and fixed in writing after your free check.',
  paid: 'Part of our fee depends on results: a fee credit if we miss a check, the final payment once enquiries arrive, and fees tied to meetings held.',
  results: SERVICE_ORDER.map((k) => servicePages[k].result) as Three['results'],
  lines: SERVICE_ORDER.map((k) => servicePages[k].card.line) as Three['lines'],
  bullets: SERVICE_ORDER.map((k) => servicePages[k].card.bullets) as Three['bullets'],
  more: 'See how it works',
  doorsTitle: 'Built for your sector',
  doorsSub: 'The same three results, in the words your applicants, patients, members and donors use.',
  doors: SECTOR_DOORS.map(({ t, d }) => ({ t, d })),
  footerServices: 'Services',
};

const sw: Three = {
  title: 'Onekana. Jibu kila ulizo. Jaza kalenda.',
  sub: 'Matokeo matatu, huduma tatu, timu moja. Anza na unalohitaji zaidi. Kila huduma inapangwa na kuthibitishwa kwa maandishi baada ya ukaguzi wako wa bure.',
  paid: 'Sehemu ya ada yetu inategemea matokeo: punguzo la ada tukikosa ukaguzi, malipo ya mwisho maombi yakianza kufika, na ada zinazohusiana na mikutano iliyofanyika.',
  results: ['Onekana', 'Jibu kila ulizo', 'Jaza kalenda'],
  lines: ['Onekana wateja wanapotafuta Google au kuuliza ChatGPT na Gemini.', 'Kila ulizo linamfikia mtu anayejulikana na linajibiwa.', 'Mikutano iliyohitimu kwenye kalenda yako. Wewe unahudhuria na kufunga mauzo.'],
  bullets: [
    ['Uonekanaji kwenye Google na AI, hukaguliwa kila mwezi', 'Tovuti ya haraka, salama na yenye nakala rudufu', 'Punguzo la ada tukikosa ukaguzi'],
    ['Tovuti, fomu na uhifadhi', 'Ufuatiliaji na CRM kwa jina lako', 'Malipo ya mwisho maulizo yakianza kufika'],
    ['Kampeni: utafutaji, mitandao, barua pepe, matukio', 'Maulizo yanajibiwa na kuhitimishwa', 'Ada kulingana na matokeo zinapatikana'],
  ],
  more: 'Jinsi inavyofanya kazi',
  doorsTitle: 'Imejengwa kwa sekta yako',
  doorsSub: 'Matokeo yale yale matatu, kwa maneno wanayotumia waombaji, wagonjwa, wanachama na wafadhili wako.',
  doors: [
    { t: 'Shule na vyuo vikuu', d: 'Maombi zaidi na uhifadhi wa siku za wazi.' },
    { t: 'Hospitali na kliniki', d: 'Maombi zaidi ya miadi yanayogeuka kuwa ziara.' },
    { t: 'SACCO, benki na bima', d: 'Maulizo zaidi ya wanachama, mikopo na bima.' },
    { t: 'NGO na wakfu', d: 'Wafadhili na washirika zaidi wanaorudi.' },
  ],
  footerServices: 'Huduma',
};

const fr: Three = {
  title: 'Être trouvé. Répondre. Remplir l’agenda.',
  sub: 'Trois résultats, trois services, une seule équipe. Commencez par celui dont vous avez le plus besoin. Chaque service est défini et fixé par écrit après votre bilan gratuit.',
  paid: 'Une partie de nos honoraires dépend des résultats : un avoir si nous manquons un contrôle, le paiement final une fois les demandes reçues, et des honoraires liés aux rendez-vous tenus.',
  results: ['Être trouvé', 'Répondre à tout', 'Remplir l’agenda'],
  lines: ['Apparaître quand vos publics cherchent sur Google ou interrogent ChatGPT et Gemini.', 'Chaque demande arrive à une personne nommée et reçoit une réponse.', 'Des rendez-vous qualifiés dans votre agenda. Vous venez et vous concluez.'],
  bullets: [
    ['Visibilité Google et IA, vérifiée chaque mois', 'Site rapide, sécurisé et sauvegardé', 'Un avoir si nous manquons un contrôle'],
    ['Site, formulaires et réservations', 'Suivi et CRM à votre nom', 'Paiement final une fois les demandes reçues'],
    ['Campagnes : recherche, réseaux, e-mail, événements', 'Demandes traitées et qualifiées', 'Honoraires liés aux résultats possibles'],
  ],
  more: 'Comment ça marche',
  doorsTitle: 'Conçu pour votre secteur',
  doorsSub: 'Les trois mêmes résultats, dans les mots de vos candidats, patients, membres et donateurs.',
  doors: [
    { t: 'Écoles et universités', d: 'Plus de candidatures et d’inscriptions aux journées portes ouvertes.' },
    { t: 'Hôpitaux et cliniques', d: 'Plus de demandes de rendez-vous qui deviennent des visites.' },
    { t: 'SACCO, banques et assureurs', d: 'Plus de demandes d’adhésion, de prêt et d’assurance.' },
    { t: 'ONG et fondations', d: 'Plus de donateurs et de partenaires qui reviennent.' },
  ],
  footerServices: 'Services',
};

const es: Three = {
  title: 'Que te encuentren. Responder. Llenar la agenda.',
  sub: 'Tres resultados, tres servicios, un solo equipo. Empieza por el que más necesitas. Cada servicio se define y se fija por escrito después de tu revisión gratuita.',
  paid: 'Parte de nuestros honorarios depende de los resultados: un crédito si fallamos una revisión, el pago final cuando llegan las consultas y honorarios ligados a las reuniones celebradas.',
  results: ['Que te encuentren', 'Responder a todo', 'Llenar la agenda'],
  lines: ['Aparece cuando tu público busca en Google o pregunta a ChatGPT y Gemini.', 'Cada consulta llega a una persona concreta y recibe respuesta.', 'Reuniones cualificadas en tu agenda. Tú te presentas y cierras.'],
  bullets: [
    ['Visibilidad en Google e IA, revisada cada mes', 'Sitio rápido, seguro y con copias de seguridad', 'Crédito en la cuota si fallamos una revisión'],
    ['Sitio web, formularios y reservas', 'Seguimiento y CRM a tu nombre', 'Pago final cuando lleguen las consultas'],
    ['Campañas: búsqueda, redes, correo, eventos', 'Consultas respondidas y cualificadas', 'Honorarios por resultados disponibles'],
  ],
  more: 'Cómo funciona',
  doorsTitle: 'Pensado para tu sector',
  doorsSub: 'Los mismos tres resultados, con las palabras de tus solicitantes, pacientes, socios y donantes.',
  doors: [
    { t: 'Escuelas y universidades', d: 'Más solicitudes y reservas para jornadas de puertas abiertas.' },
    { t: 'Hospitales y clínicas', d: 'Más solicitudes de cita que se convierten en visitas.' },
    { t: 'SACCO, bancos y aseguradoras', d: 'Más consultas de socios, préstamos y pólizas.' },
    { t: 'ONG y fundaciones', d: 'Más donantes y socios que vuelven.' },
  ],
  footerServices: 'Servicios',
};

const de: Three = {
  title: 'Gefunden werden. Antworten. Termine füllen.',
  sub: 'Drei Ergebnisse, drei Leistungen, ein Team. Beginnen Sie mit dem, was Sie am dringendsten brauchen. Jede Leistung wird nach Ihrem kostenlosen Check schriftlich festgelegt.',
  paid: 'Ein Teil unseres Honorars hängt vom Ergebnis ab: eine Gutschrift, wenn wir einen Check verpassen, die Schlusszahlung erst, wenn Anfragen eingehen, und Honorare, die an stattgefundene Termine gebunden sind.',
  results: ['Gefunden werden', 'Jede Anfrage beantworten', 'Termine füllen'],
  lines: ['Sichtbar sein, wenn Ihre Zielgruppe bei Google sucht oder ChatGPT und Gemini fragt.', 'Jede Anfrage erreicht eine feste Ansprechperson und wird beantwortet.', 'Qualifizierte Termine in Ihrem Kalender. Sie kommen und schließen ab.'],
  bullets: [
    ['Google- und KI-Sichtbarkeit, monatlich geprüft', 'Schnelle, sichere Website mit Backups', 'Gutschrift, wenn wir eine Prüfung verpassen'],
    ['Website, Formulare und Buchungen', 'Nachverfolgung und CRM auf Ihren Namen', 'Schlusszahlung, sobald Anfragen eingehen'],
    ['Kampagnen: Suche, Social, E-Mail, Events', 'Anfragen beantwortet und qualifiziert', 'Erfolgsabhängige Honorare möglich'],
  ],
  more: 'So funktioniert es',
  doorsTitle: 'Für Ihre Branche gebaut',
  doorsSub: 'Dieselben drei Ergebnisse, in der Sprache Ihrer Bewerber, Patienten, Mitglieder und Spender.',
  doors: [
    { t: 'Schulen und Universitäten', d: 'Mehr Bewerbungen und Anmeldungen zu Tagen der offenen Tür.' },
    { t: 'Krankenhäuser und Kliniken', d: 'Mehr Terminanfragen, aus denen Besuche werden.' },
    { t: 'SACCOs, Banken und Versicherer', d: 'Mehr Anfragen zu Mitgliedschaft, Krediten und Policen.' },
    { t: 'NGOs und Stiftungen', d: 'Mehr Spender und Partner, die wiederkommen.' },
  ],
  footerServices: 'Leistungen',
};

const pl: Three = {
  title: 'Bądź widoczny. Odpowiadaj. Zapełnij kalendarz.',
  sub: 'Trzy rezultaty, trzy usługi, jeden zespół. Zacznij od tego, czego potrzebujesz najbardziej. Każda usługa jest ustalana na piśmie po bezpłatnej konsultacji.',
  paid: 'Część naszego wynagrodzenia zależy od wyników: rabat, jeśli pominiemy kontrolę, płatność końcowa dopiero, gdy wpłyną zapytania, oraz opłaty powiązane z odbytymi spotkaniami.',
  results: ['Bądź widoczny', 'Odpowiadaj na wszystko', 'Zapełnij kalendarz'],
  lines: ['Pojawiaj się, gdy odbiorcy szukają w Google lub pytają ChatGPT i Gemini.', 'Każde zapytanie trafia do konkretnej osoby i dostaje odpowiedź.', 'Kwalifikowane spotkania w Twoim kalendarzu. Ty przychodzisz i finalizujesz.'],
  bullets: [
    ['Widoczność w Google i AI, sprawdzana co miesiąc', 'Szybka, bezpieczna strona z kopiami zapasowymi', 'Rabat, jeśli pominiemy kontrolę'],
    ['Strona, formularze i rezerwacje', 'Obsługa zapytań i CRM na Twoje nazwisko', 'Ostatnia płatność po wpłynięciu zapytań'],
    ['Kampanie: wyszukiwarka, social media, e-mail, wydarzenia', 'Zapytania obsłużone i zakwalifikowane', 'Możliwe wynagrodzenie za wyniki'],
  ],
  more: 'Jak to działa',
  doorsTitle: 'Stworzone dla Twojego sektora',
  doorsSub: 'Te same trzy rezultaty, w języku Twoich kandydatów, pacjentów, członków i darczyńców.',
  doors: [
    { t: 'Szkoły i uczelnie', d: 'Więcej zgłoszeń i zapisów na dni otwarte.' },
    { t: 'Szpitale i kliniki', d: 'Więcej próśb o wizytę, które kończą się wizytą.' },
    { t: 'SACCO, banki i ubezpieczyciele', d: 'Więcej zapytań o członkostwo, kredyty i polisy.' },
    { t: 'Organizacje pozarządowe i fundacje', d: 'Więcej darczyńców i partnerów, którzy wracają.' },
  ],
  footerServices: 'Usługi',
};

export const three: Record<Lang, Three> = { en, sw, fr, es, de, pl };
export const SERVICE_HREFS: string[] = SERVICE_ORDER.map((k: ServiceKey) => `/${k}`);
export const DOOR_HREFS: string[] = SECTOR_DOORS.map((d) => d.href);

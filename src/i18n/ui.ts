/** Shared interface words (booking card, booking section, footer, chat, cookie notice) in every site language. */
import type { Lang } from './home';

export interface BookingWords {
  locale: string;
  week: string[];
  sectors: string[]; // shown to the visitor; the English value is what reaches the team
  titlePick: string; titleDetails: string; titleSent: string;
  meta: (host: string) => string;
  steps: string[]; stepsLabel: string;
  prev: string; next: string; unavailable: string;
  hours: string; chooseDay: string; times: string; yourTz: string; available: string; pickDay: string;
  name: string; email: string; org: string; sector: string; choose: string; phone: string; site: string; optional: string;
  privacy: string; privacyLink: string;
  errName: string; errEmail: string; errOrg: string; errPhone: string; errSite: string; noSite: string; failed: (email: string) => string;
  thanks: string; confirm: [string, string]; ref: string;
  call: string; yourTime: string; chooseDayTime: string;
  back: string; cont: string; sending: string; request: string;
  google: string; googleLink: string;
}

export interface UiWords {
  booking: BookingWords;
  section: { howLabel: string; steps: string[]; tenderQ: string; tenderA: [string, string]; tenderBtn: string; reply: string; whatsapp: string; orEmail: string };
  footer: { aiLine: string; blurb?: string; tagline?: string; skip: string; about: string; blog: string; careers: string; agency: string; home: string; websitesFor: string; contact: string; talkNow: string; offices: string; privacy: string; cookies: string; social: string; sectors: string[] };
  chat: { title: string; reply: string; hi: string; tender: string; msg: string; msgPh: string; name: string; email: string; send: string; sending: string; thanks: string; open: string; close: string; top: string; errMsg: string; errName: string; errEmail: string; failed: string };
  cookie: { text: string; policy: string; settings: string; essential: string; all: string; label: string };
}

const EN_SECTORS = ['NGO or charity', 'Education', 'Hospital or clinic', 'Bank, SACCO or insurer', 'Business', 'Other'];
export const SECTOR_VALUES = EN_SECTORS;

const en: UiWords = {
  booking: {
    locale: 'en-GB', week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], sectors: EN_SECTORS,
    titlePick: 'Free enquiry and AI visibility check', titleDetails: 'Your details', titleSent: 'Request received',
    meta: (_h) => '30 minutes · Google Meet · with a director', steps: ['Time', 'Details', 'Done'], stepsLabel: 'Booking steps',
    prev: 'Previous month', next: 'Next month', unavailable: ', unavailable',
    hours: 'Weekdays, 9am to 5pm East Africa Time. Book at least a day ahead.', chooseDay: 'Choose a day',
    times: 'Times in East Africa Time (Nairobi)', yourTz: 'your time zone', available: 'Available times', pickDay: 'Pick a highlighted day to see times.',
    name: 'Name', email: 'Email for the invite', org: 'Organisation', sector: 'Sector', choose: 'Choose one', phone: 'Phone or WhatsApp', site: 'Current website', optional: '(optional)',
    privacy: 'We use these details only to arrange and prepare for the call.', privacyLink: 'Privacy notice',
    errName: 'Enter your name.', errEmail: 'Enter an email we can send the invite to.', errOrg: 'Enter your organisation.', errPhone: 'Enter a phone or WhatsApp number (add the country code if you are outside Kenya).', errSite: 'Enter your website address, for example yourorganisation.co.ke, or tick "No website yet".', noSite: 'No website yet',
    failed: (e) => `That didn’t send. Please try again, or email ${e}.`,
    thanks: 'Thanks. Your time is requested.', confirm: ['will confirm', 'with a Google Calendar invite and Meet link within one working day.'], ref: 'Your reference:',
    call: 'Call:', yourTime: 'your time', chooseDayTime: 'Choose a day and time.',
    back: 'Back', cont: 'Continue', sending: 'Sending…', request: 'Request this time',
    google: 'Prefer Google Calendar?', googleLink: 'Book on our Google booking page',
  },
  section: { howLabel: 'How booking works', steps: ['Pick a day and time', 'Add your details', 'Get your invite and Meet link'], tenderQ: 'Have a tender or RFP?', tenderA: ['Send it to', 'and we will reply within one working day with our questions and next steps.'], tenderBtn: 'Send a tender', reply: 'Every request gets a reply within one working day. Prefer to talk now?', whatsapp: 'WhatsApp', orEmail: 'or email' },
  footer: { aiLine: 'An AI-first growth agency. AI does the work, people make the calls.', blog: 'Blog', careers: 'Careers', about: 'About us', skip: 'Skip to content', agency: 'Agency', home: 'Home', websitesFor: 'Websites for', contact: 'Contact', talkNow: 'Prefer to talk now?', offices: 'Offices', privacy: 'Privacy & cookies', cookies: 'Cookie settings', social: 'Golive on social media', sectors: ['Education', 'Healthcare', 'Financial institutions', 'NGOs', 'Business'] },
  chat: { title: 'Chat with Golive', reply: 'We reply within one working day.', hi: 'Hi! How can we help you today?', tender: 'Send a tender', msg: 'Your message', msgPh: 'Type your message…', name: 'Your name', email: 'Your email', send: 'Send message', sending: 'Sending…', thanks: 'Thanks! Your message is with our team. We will reply by email within one working day.', open: 'Chat with Golive', close: 'Close chat', top: 'Back to top', errMsg: 'Please type a message.', errName: 'Please add your name.', errEmail: 'Please add a valid email so we can reply.', failed: 'Sorry, that did not send. Please email ' },
  cookie: { text: 'We use cookies to measure and improve the site.', policy: 'Privacy policy', settings: 'Settings', essential: 'Essential only', all: 'Accept all', label: 'Cookie notice' },
};

const sw: UiWords = {
  booking: {
    locale: 'sw-KE', week: ['Jtt', 'Jnn', 'Jtn', 'Alh', 'Ijm', 'Jms', 'Jpl'], sectors: ['NGO au shirika la hisani', 'Elimu', 'Hospitali au kliniki', 'Benki, SACCO au bima', 'Biashara', 'Nyingine'],
    titlePick: 'Simu ya mipango ya tovuti', titleDetails: 'Maelezo yako', titleSent: 'Ombi limepokelewa',
    meta: (h) => `Dakika 30 · Google Meet · na ${h}`, steps: ['Muda', 'Maelezo', 'Imekamilika'], stepsLabel: 'Hatua za kupanga',
    prev: 'Mwezi uliopita', next: 'Mwezi ujao', unavailable: ', haipatikani',
    hours: 'Siku za kazi, saa 3 asubuhi hadi saa 11 jioni (EAT). Panga angalau siku moja kabla.', chooseDay: 'Chagua siku',
    times: 'Saa za Afrika Mashariki (Nairobi)', yourTz: 'saa za eneo lako', available: 'Muda unaopatikana', pickDay: 'Chagua siku iliyoangaziwa kuona muda.',
    name: 'Jina', email: 'Barua pepe ya mwaliko', org: 'Shirika', sector: 'Sekta', choose: 'Chagua moja', phone: 'Simu au WhatsApp', site: 'Tovuti ya sasa', optional: '(si lazima)',
    privacy: 'Tunatumia maelezo haya kupanga na kujiandaa kwa simu tu.', privacyLink: 'Taarifa ya faragha',
    errName: 'Andika jina lako.', errEmail: 'Andika barua pepe tunayoweza kutuma mwaliko.', errOrg: 'Andika jina la shirika lako.', errPhone: 'Andika nambari ya simu au WhatsApp (ongeza msimbo wa nchi ikiwa uko nje ya Kenya).', errSite: 'Andika anwani ya tovuti yako, mfano shirikalako.co.ke, au weka alama "Hatuna tovuti bado".', noSite: 'Hatuna tovuti bado',
    failed: (e) => `Haikutumwa. Tafadhali jaribu tena, au tuma barua pepe kwa ${e}.`,
    thanks: 'Asante. Muda wako umeombwa.', confirm: ['atathibitisha', 'kwa mwaliko wa Google Calendar na kiungo cha Meet ndani ya siku moja ya kazi.'], ref: 'Nambari yako ya kumbukumbu:',
    call: 'Simu:', yourTime: 'saa zako', chooseDayTime: 'Chagua siku na muda.',
    back: 'Rudi', cont: 'Endelea', sending: 'Inatuma…', request: 'Omba muda huu',
    google: 'Unapendelea Google Calendar?', googleLink: 'Panga kwenye ukurasa wetu wa Google',
  },
  section: { howLabel: 'Jinsi ya kupanga', steps: ['Chagua siku na muda', 'Ongeza maelezo yako', 'Pokea mwaliko na kiungo cha Meet'], tenderQ: 'Una zabuni au RFP?', tenderA: ['Itume kwa', 'na tutajibu ndani ya siku moja ya kazi na maswali yetu na hatua zinazofuata.'], tenderBtn: 'Tuma zabuni', reply: 'Kila ombi hujibiwa ndani ya siku moja ya kazi. Ungependa kuzungumza sasa?', whatsapp: 'WhatsApp', orEmail: 'au barua pepe' },
  footer: { aiLine: 'Wakala wa ukuaji unaotanguliza AI. AI hufanya kazi, watu hufanya maamuzi.', blog: 'Blogu', careers: 'Nafasi za kazi', about: 'Kuhusu sisi', blurb: 'Golive Interactive ni wakala wa ukuaji wa kidijitali na uzoefu wa wateja. Tunaunganisha masoko yako, tovuti, matukio ya moja kwa moja na ufuatiliaji ili watu wanaokuona waulize, wahifadhi, waombe, wajisajili au wachangie.', tagline: 'Geuza hamu kuwa hatua.', skip: 'Ruka hadi maudhui', agency: 'Kampuni', home: 'Nyumbani', websitesFor: 'Tovuti za', contact: 'Mawasiliano', talkNow: 'Ungependa kuzungumza sasa?', offices: 'Ofisi', privacy: 'Faragha na vidakuzi', cookies: 'Mipangilio ya vidakuzi', social: 'Golive kwenye mitandao ya kijamii', sectors: ['Elimu', 'Afya', 'Taasisi za fedha', 'NGO', 'Biashara'] },
  chat: { title: 'Ongea na Golive', reply: 'Tunajibu ndani ya siku moja ya kazi.', hi: 'Habari! Tunaweza kukusaidiaje leo?', tender: 'Tuma zabuni', msg: 'Ujumbe wako', msgPh: 'Andika ujumbe wako…', name: 'Jina lako', email: 'Barua pepe yako', send: 'Tuma ujumbe', sending: 'Inatuma…', thanks: 'Asante! Ujumbe wako umefika kwa timu yetu. Tutajibu kwa barua pepe ndani ya siku moja ya kazi.', open: 'Ongea na Golive', close: 'Funga mazungumzo', top: 'Rudi juu', errMsg: 'Tafadhali andika ujumbe.', errName: 'Tafadhali andika jina lako.', errEmail: 'Tafadhali andika barua pepe sahihi ili tuweze kujibu.', failed: 'Samahani, haikutumwa. Tafadhali tuma barua pepe kwa ' },
  cookie: { text: 'Tunatumia vidakuzi kupima na kuboresha tovuti.', policy: 'Sera ya faragha', settings: 'Mipangilio', essential: 'Muhimu tu', all: 'Kubali zote', label: 'Taarifa ya vidakuzi' },
};

const fr: UiWords = {
  booking: {
    locale: 'fr-FR', week: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'], sectors: ['ONG ou association', 'Éducation', 'Hôpital ou clinique', 'Banque, SACCO ou assureur', 'Entreprise', 'Autre'],
    titlePick: 'Appel de planification', titleDetails: 'Vos coordonnées', titleSent: 'Demande reçue',
    meta: (h) => `30 minutes · Google Meet · avec ${h}`, steps: ['Horaire', 'Coordonnées', 'Terminé'], stepsLabel: 'Étapes de réservation',
    prev: 'Mois précédent', next: 'Mois suivant', unavailable: ', indisponible',
    hours: 'En semaine, de 9 h à 17 h, heure d’Afrique de l’Est. Réservez au moins un jour à l’avance.', chooseDay: 'Choisissez un jour',
    times: 'Heures d’Afrique de l’Est (Nairobi)', yourTz: 'votre fuseau horaire', available: 'Créneaux disponibles', pickDay: 'Choisissez un jour en surbrillance pour voir les créneaux.',
    name: 'Nom', email: 'E-mail pour l’invitation', org: 'Organisation', sector: 'Secteur', choose: 'Choisir', phone: 'Téléphone ou WhatsApp', site: 'Site actuel', optional: '(facultatif)',
    privacy: 'Nous utilisons ces informations uniquement pour organiser et préparer l’appel.', privacyLink: 'Politique de confidentialité',
    errName: 'Indiquez votre nom.', errEmail: 'Indiquez un e-mail pour recevoir l’invitation.', errOrg: 'Indiquez votre organisation.', errPhone: 'Indiquez un numéro de téléphone ou WhatsApp (avec l’indicatif du pays hors du Kenya).', errSite: 'Indiquez l’adresse de votre site, par exemple votreorganisation.org, ou cochez « Pas encore de site ».', noSite: 'Pas encore de site',
    failed: (e) => `L’envoi a échoué. Réessayez ou écrivez à ${e}.`,
    thanks: 'Merci. Votre créneau est demandé.', confirm: ['confirmera', 'avec une invitation Google Agenda et un lien Meet sous un jour ouvré.'], ref: 'Votre référence :',
    call: 'Appel :', yourTime: 'votre heure', chooseDayTime: 'Choisissez un jour et une heure.',
    back: 'Retour', cont: 'Continuer', sending: 'Envoi…', request: 'Demander ce créneau',
    google: 'Vous préférez Google Agenda ?', googleLink: 'Réserver sur notre page Google',
  },
  section: { howLabel: 'Comment réserver', steps: ['Choisissez un jour et une heure', 'Ajoutez vos coordonnées', 'Recevez l’invitation et le lien Meet'], tenderQ: 'Un appel d’offres ou un RFP ?', tenderA: ['Envoyez-le à', 'et nous répondrons sous un jour ouvré avec nos questions et les prochaines étapes.'], tenderBtn: 'Envoyer un appel d’offres', reply: 'Chaque demande reçoit une réponse sous un jour ouvré. Vous préférez parler maintenant ?', whatsapp: 'WhatsApp', orEmail: 'ou écrivez à' },
  footer: { aiLine: 'Une agence de croissance AI-first. L’IA fait le travail, les humains décident.', blog: 'Blog', careers: 'Carrières', about: 'À propos', blurb: 'Golive Interactive est une agence de croissance digitale et d’expérience client. Nous relions votre marketing, votre site, vos événements et votre suivi pour que les personnes qui vous remarquent prennent contact, réservent, postulent, s’inscrivent ou donnent.', tagline: 'Transformez l’intérêt en action.', skip: 'Aller au contenu', agency: 'Agence', home: 'Accueil', websitesFor: 'Sites pour', contact: 'Contact', talkNow: 'Vous préférez parler maintenant ?', offices: 'Bureaux', privacy: 'Confidentialité et cookies', cookies: 'Paramètres des cookies', social: 'Golive sur les réseaux sociaux', sectors: ['Éducation', 'Santé', 'Institutions financières', 'ONG', 'Entreprises'] },
  chat: { title: 'Discuter avec Golive', reply: 'Réponse sous un jour ouvré.', hi: 'Bonjour ! Comment pouvons-nous vous aider ?', tender: 'Envoyer un appel d’offres', msg: 'Votre message', msgPh: 'Écrivez votre message…', name: 'Votre nom', email: 'Votre e-mail', send: 'Envoyer', sending: 'Envoi…', thanks: 'Merci ! Votre message est transmis à notre équipe. Nous répondrons par e-mail sous un jour ouvré.', open: 'Discuter avec Golive', close: 'Fermer la discussion', top: 'Retour en haut', errMsg: 'Veuillez écrire un message.', errName: 'Veuillez indiquer votre nom.', errEmail: 'Veuillez indiquer un e-mail valide pour que nous puissions répondre.', failed: 'Désolé, l’envoi a échoué. Écrivez à ' },
  cookie: { text: 'Nous utilisons des cookies pour mesurer et améliorer le site.', policy: 'Politique de confidentialité', settings: 'Paramètres', essential: 'Essentiels uniquement', all: 'Tout accepter', label: 'Avis sur les cookies' },
};

const es: UiWords = {
  booking: {
    locale: 'es-ES', week: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], sectors: ['ONG o entidad benéfica', 'Educación', 'Hospital o clínica', 'Banco, SACCO o aseguradora', 'Empresa', 'Otro'],
    titlePick: 'Llamada de planificación', titleDetails: 'Tus datos', titleSent: 'Solicitud recibida',
    meta: (h) => `30 minutos · Google Meet · con ${h}`, steps: ['Hora', 'Datos', 'Listo'], stepsLabel: 'Pasos de la reserva',
    prev: 'Mes anterior', next: 'Mes siguiente', unavailable: ', no disponible',
    hours: 'Días laborables, de 9:00 a 17:00, hora de África Oriental. Reserva con al menos un día de antelación.', chooseDay: 'Elige un día',
    times: 'Horas de África Oriental (Nairobi)', yourTz: 'tu zona horaria', available: 'Horas disponibles', pickDay: 'Elige un día resaltado para ver las horas.',
    name: 'Nombre', email: 'Correo para la invitación', org: 'Organización', sector: 'Sector', choose: 'Elige uno', phone: 'Teléfono o WhatsApp', site: 'Sitio web actual', optional: '(opcional)',
    privacy: 'Usamos estos datos solo para organizar y preparar la llamada.', privacyLink: 'Aviso de privacidad',
    errName: 'Escribe tu nombre.', errEmail: 'Escribe un correo al que enviar la invitación.', errOrg: 'Escribe tu organización.', errPhone: 'Escribe un teléfono o WhatsApp (con el prefijo del país si no estás en Kenia).', errSite: 'Escribe la dirección de tu web, por ejemplo tuorganizacion.org, o marca «Aún no tenemos web».', noSite: 'Aún no tenemos web',
    failed: (e) => `No se pudo enviar. Inténtalo de nuevo o escribe a ${e}.`,
    thanks: 'Gracias. Tu hora está solicitada.', confirm: ['confirmará', 'con una invitación de Google Calendar y un enlace de Meet en un día hábil.'], ref: 'Tu referencia:',
    call: 'Llamada:', yourTime: 'tu hora', chooseDayTime: 'Elige un día y una hora.',
    back: 'Atrás', cont: 'Continuar', sending: 'Enviando…', request: 'Solicitar esta hora',
    google: '¿Prefieres Google Calendar?', googleLink: 'Reserva en nuestra página de Google',
  },
  section: { howLabel: 'Cómo reservar', steps: ['Elige un día y una hora', 'Añade tus datos', 'Recibe la invitación y el enlace de Meet'], tenderQ: '¿Tienes una licitación o RFP?', tenderA: ['Envíala a', 'y responderemos en un día hábil con nuestras preguntas y los siguientes pasos.'], tenderBtn: 'Enviar una licitación', reply: 'Cada solicitud recibe respuesta en un día hábil. ¿Prefieres hablar ahora?', whatsapp: 'WhatsApp', orEmail: 'o escribe a' },
  footer: { aiLine: 'Una agencia de crecimiento centrada en la IA. La IA hace el trabajo, las personas deciden.', blog: 'Blog', careers: 'Empleo', about: 'Sobre nosotros', blurb: 'Golive Interactive es una agencia de crecimiento digital y experiencia de cliente. Conectamos tu marketing, tu sitio web, tus eventos y el seguimiento para que quienes te descubren consulten, reserven, soliciten, se inscriban o donen.', tagline: 'Convierte el interés en acción.', skip: 'Ir al contenido', agency: 'Agencia', home: 'Inicio', websitesFor: 'Sitios para', contact: 'Contacto', talkNow: '¿Prefieres hablar ahora?', offices: 'Oficinas', privacy: 'Privacidad y cookies', cookies: 'Configuración de cookies', social: 'Golive en redes sociales', sectors: ['Educación', 'Salud', 'Instituciones financieras', 'ONG', 'Empresas'] },
  chat: { title: 'Habla con Golive', reply: 'Respondemos en un día hábil.', hi: '¡Hola! ¿Cómo podemos ayudarte hoy?', tender: 'Enviar una licitación', msg: 'Tu mensaje', msgPh: 'Escribe tu mensaje…', name: 'Tu nombre', email: 'Tu correo', send: 'Enviar mensaje', sending: 'Enviando…', thanks: '¡Gracias! Tu mensaje está con nuestro equipo. Responderemos por correo en un día hábil.', open: 'Habla con Golive', close: 'Cerrar chat', top: 'Volver arriba', errMsg: 'Escribe un mensaje.', errName: 'Añade tu nombre.', errEmail: 'Añade un correo válido para poder responderte.', failed: 'Lo sentimos, no se pudo enviar. Escribe a ' },
  cookie: { text: 'Usamos cookies para medir y mejorar el sitio.', policy: 'Política de privacidad', settings: 'Configuración', essential: 'Solo esenciales', all: 'Aceptar todas', label: 'Aviso de cookies' },
};

const de: UiWords = {
  booking: {
    locale: 'de-DE', week: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], sectors: ['NGO oder gemeinnützige Organisation', 'Bildung', 'Krankenhaus oder Klinik', 'Bank, SACCO oder Versicherer', 'Unternehmen', 'Sonstiges'],
    titlePick: 'Planungsgespräch', titleDetails: 'Ihre Angaben', titleSent: 'Anfrage erhalten',
    meta: (h) => `30 Minuten · Google Meet · mit ${h}`, steps: ['Zeit', 'Angaben', 'Fertig'], stepsLabel: 'Buchungsschritte',
    prev: 'Vorheriger Monat', next: 'Nächster Monat', unavailable: ', nicht verfügbar',
    hours: 'Werktags, 9 bis 17 Uhr ostafrikanischer Zeit. Bitte mindestens einen Tag im Voraus buchen.', chooseDay: 'Tag wählen',
    times: 'Zeiten in ostafrikanischer Zeit (Nairobi)', yourTz: 'Ihre Zeitzone', available: 'Verfügbare Zeiten', pickDay: 'Wählen Sie einen markierten Tag, um Zeiten zu sehen.',
    name: 'Name', email: 'E-Mail für die Einladung', org: 'Organisation', sector: 'Branche', choose: 'Bitte wählen', phone: 'Telefon oder WhatsApp', site: 'Aktuelle Website', optional: '(optional)',
    privacy: 'Wir nutzen diese Angaben nur, um das Gespräch zu planen und vorzubereiten.', privacyLink: 'Datenschutzhinweis',
    errName: 'Bitte geben Sie Ihren Namen ein.', errEmail: 'Bitte geben Sie eine E-Mail für die Einladung ein.', errOrg: 'Bitte geben Sie Ihre Organisation ein.', errPhone: 'Bitte geben Sie eine Telefon- oder WhatsApp-Nummer an (außerhalb Kenias mit Ländervorwahl).', errSite: 'Bitte geben Sie Ihre Website-Adresse an, z. B. ihre-organisation.de, oder wählen Sie „Noch keine Website“.', noSite: 'Noch keine Website',
    failed: (e) => `Das hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an ${e}.`,
    thanks: 'Danke. Ihr Termin ist angefragt.', confirm: ['bestätigt', 'innerhalb eines Werktags mit einer Google-Kalender-Einladung und einem Meet-Link.'], ref: 'Ihre Referenz:',
    call: 'Gespräch:', yourTime: 'Ihre Zeit', chooseDayTime: 'Wählen Sie Tag und Uhrzeit.',
    back: 'Zurück', cont: 'Weiter', sending: 'Wird gesendet…', request: 'Diesen Termin anfragen',
    google: 'Lieber Google Kalender?', googleLink: 'Auf unserer Google-Buchungsseite buchen',
  },
  section: { howLabel: 'So funktioniert die Buchung', steps: ['Tag und Uhrzeit wählen', 'Angaben ergänzen', 'Einladung und Meet-Link erhalten'], tenderQ: 'Haben Sie eine Ausschreibung oder ein RFP?', tenderA: ['Senden Sie sie an', 'und wir antworten innerhalb eines Werktags mit unseren Fragen und den nächsten Schritten.'], tenderBtn: 'Ausschreibung senden', reply: 'Jede Anfrage erhält innerhalb eines Werktags eine Antwort. Lieber gleich sprechen?', whatsapp: 'WhatsApp', orEmail: 'oder per E-Mail an' },
  footer: { aiLine: 'Eine KI-first-Wachstumsagentur. Die KI erledigt die Arbeit, Menschen entscheiden.', blog: 'Blog', careers: 'Karriere', about: 'Über uns', blurb: 'Golive Interactive ist eine Agentur für digitales Wachstum und Kundenerlebnis. Wir verbinden Marketing, Website, Live-Erlebnisse und Nachfassen, damit Menschen, die auf Sie aufmerksam werden, anfragen, buchen, sich bewerben, anmelden oder spenden.', tagline: 'Interesse in Handlung verwandeln.', skip: 'Zum Inhalt springen', agency: 'Agentur', home: 'Start', websitesFor: 'Websites für', contact: 'Kontakt', talkNow: 'Lieber gleich sprechen?', offices: 'Büros', privacy: 'Datenschutz & Cookies', cookies: 'Cookie-Einstellungen', social: 'Golive in sozialen Medien', sectors: ['Bildung', 'Gesundheit', 'Finanzinstitute', 'NGOs', 'Unternehmen'] },
  chat: { title: 'Chat mit Golive', reply: 'Antwort innerhalb eines Werktags.', hi: 'Hallo! Wie können wir Ihnen helfen?', tender: 'Ausschreibung senden', msg: 'Ihre Nachricht', msgPh: 'Nachricht eingeben…', name: 'Ihr Name', email: 'Ihre E-Mail', send: 'Nachricht senden', sending: 'Wird gesendet…', thanks: 'Danke! Ihre Nachricht ist bei unserem Team. Wir antworten innerhalb eines Werktags per E-Mail.', open: 'Chat mit Golive', close: 'Chat schließen', top: 'Nach oben', errMsg: 'Bitte schreiben Sie eine Nachricht.', errName: 'Bitte geben Sie Ihren Namen an.', errEmail: 'Bitte geben Sie eine gültige E-Mail an, damit wir antworten können.', failed: 'Leider wurde nichts gesendet. Bitte schreiben Sie an ' },
  cookie: { text: 'Wir verwenden Cookies, um die Website zu messen und zu verbessern.', policy: 'Datenschutzerklärung', settings: 'Einstellungen', essential: 'Nur notwendige', all: 'Alle akzeptieren', label: 'Cookie-Hinweis' },
};

const pl: UiWords = {
  booking: {
    locale: 'pl-PL', week: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'], sectors: ['Organizacja pozarządowa lub charytatywna', 'Edukacja', 'Szpital lub klinika', 'Bank, SACCO lub ubezpieczyciel', 'Firma', 'Inne'],
    titlePick: 'Rozmowa o planie strony', titleDetails: 'Twoje dane', titleSent: 'Prośba przyjęta',
    meta: (h) => `30 minut · Google Meet · z ${h}`, steps: ['Termin', 'Dane', 'Gotowe'], stepsLabel: 'Kroki rezerwacji',
    prev: 'Poprzedni miesiąc', next: 'Następny miesiąc', unavailable: ', niedostępny',
    hours: 'Dni robocze, 9:00–17:00 czasu wschodnioafrykańskiego. Rezerwuj co najmniej dzień wcześniej.', chooseDay: 'Wybierz dzień',
    times: 'Godziny czasu wschodnioafrykańskiego (Nairobi)', yourTz: 'Twoja strefa czasowa', available: 'Dostępne godziny', pickDay: 'Wybierz wyróżniony dzień, aby zobaczyć godziny.',
    name: 'Imię i nazwisko', email: 'E-mail do zaproszenia', org: 'Organizacja', sector: 'Sektor', choose: 'Wybierz', phone: 'Telefon lub WhatsApp', site: 'Obecna strona', optional: '(opcjonalnie)',
    privacy: 'Używamy tych danych wyłącznie do umówienia i przygotowania rozmowy.', privacyLink: 'Informacja o prywatności',
    errName: 'Podaj imię i nazwisko.', errEmail: 'Podaj e-mail, na który wyślemy zaproszenie.', errOrg: 'Podaj nazwę organizacji.', errPhone: 'Podaj numer telefonu lub WhatsApp (z numerem kierunkowym kraju spoza Kenii).', errSite: 'Podaj adres strony, np. twojaorganizacja.pl, lub zaznacz „Nie mamy jeszcze strony”.', noSite: 'Nie mamy jeszcze strony',
    failed: (e) => `Nie udało się wysłać. Spróbuj ponownie lub napisz na ${e}.`,
    thanks: 'Dziękujemy. Termin został zgłoszony.', confirm: ['potwierdzi', 'zaproszeniem Google Calendar z linkiem do Meet w ciągu jednego dnia roboczego.'], ref: 'Twój numer referencyjny:',
    call: 'Rozmowa:', yourTime: 'Twój czas', chooseDayTime: 'Wybierz dzień i godzinę.',
    back: 'Wstecz', cont: 'Dalej', sending: 'Wysyłanie…', request: 'Poproś o ten termin',
    google: 'Wolisz Google Calendar?', googleLink: 'Zarezerwuj na naszej stronie Google',
  },
  section: { howLabel: 'Jak zarezerwować', steps: ['Wybierz dzień i godzinę', 'Dodaj swoje dane', 'Otrzymaj zaproszenie i link do Meet'], tenderQ: 'Masz przetarg lub zapytanie ofertowe?', tenderA: ['Wyślij je na', 'a odpowiemy w ciągu jednego dnia roboczego z pytaniami i kolejnymi krokami.'], tenderBtn: 'Wyślij przetarg', reply: 'Każda prośba otrzymuje odpowiedź w ciągu dnia roboczego. Wolisz porozmawiać od razu?', whatsapp: 'WhatsApp', orEmail: 'lub napisz na' },
  footer: { aiLine: 'Agencja wzrostu oparta na AI. AI wykonuje pracę, ludzie podejmują decyzje.', blog: 'Blog', careers: 'Kariera', about: 'O nas', blurb: 'Golive Interactive to agencja wzrostu cyfrowego i doświadczeń klientów. Łączymy marketing, stronę, wydarzenia na żywo i kontakt z klientami, aby osoby, które Cię zauważą, pytały, rezerwowały, aplikowały, rejestrowały się lub wspierały.', tagline: 'Zamień zainteresowanie w działanie.', skip: 'Przejdź do treści', agency: 'Agencja', home: 'Strona główna', websitesFor: 'Strony dla', contact: 'Kontakt', talkNow: 'Wolisz porozmawiać od razu?', offices: 'Biura', privacy: 'Prywatność i cookies', cookies: 'Ustawienia cookies', social: 'Golive w mediach społecznościowych', sectors: ['Edukacja', 'Ochrona zdrowia', 'Instytucje finansowe', 'Organizacje pozarządowe', 'Firmy'] },
  chat: { title: 'Napisz do Golive', reply: 'Odpowiadamy w ciągu dnia roboczego.', hi: 'Cześć! W czym możemy pomóc?', tender: 'Wyślij przetarg', msg: 'Twoja wiadomość', msgPh: 'Napisz wiadomość…', name: 'Imię i nazwisko', email: 'Twój e-mail', send: 'Wyślij wiadomość', sending: 'Wysyłanie…', thanks: 'Dziękujemy! Wiadomość trafiła do naszego zespołu. Odpowiemy e-mailem w ciągu jednego dnia roboczego.', open: 'Napisz do Golive', close: 'Zamknij czat', top: 'Na górę', errMsg: 'Napisz wiadomość.', errName: 'Podaj imię i nazwisko.', errEmail: 'Podaj poprawny e-mail, abyśmy mogli odpowiedzieć.', failed: 'Niestety nie udało się wysłać. Napisz na ' },
  cookie: { text: 'Używamy plików cookie, aby mierzyć i ulepszać stronę.', policy: 'Polityka prywatności', settings: 'Ustawienia', essential: 'Tylko niezbędne', all: 'Akceptuj wszystkie', label: 'Informacja o cookies' },
};

export const ui: Record<Lang, UiWords> = { en, sw, fr, es, de, pl };

/** Floating chat (bottom left) and quick booking card (bottom right), see FloatingUI.astro. */
export interface FloatWords {
  chatTitle: string; chatSub: string; wa: string; li: string; write: string; back: string; waText: string; book: string;
  role: string; online: string; away: string;
  qTitle: string; qDesc: string; pick: string; qCta: string; qOpen: string; qClose: string; teaser: string; hours: string;
}

export const floatWords: Record<Lang, FloatWords> = {
  en: {
    chatTitle: 'Chat with our team', chatSub: 'Pick how you’d like to reach us.', wa: 'Chat on WhatsApp', li: 'Message us on LinkedIn', write: 'Send us a message', back: 'Back',
    waText: 'Hi Golive, I’d like to talk about a website.', book: 'Get your free check',
    role: 'Director, Creative & Technology', online: 'Available now', away: 'Replies within one working day',
    qTitle: 'Free enquiry and AI visibility check', qDesc: 'A free 30-minute call on Google Meet. Before we speak, we look at your website and what Google and AI assistants say about you, then agree the next steps with you.',
    pick: 'Pick a day', qCta: 'Choose a time', qOpen: 'Get your free check', qClose: 'Close booking', teaser: 'Free check', hours: 'Weekdays, 9am to 5pm East Africa Time.',
  },
  sw: {
    chatTitle: 'Ongea na timu yetu', chatSub: 'Chagua njia ya kutufikia.', wa: 'Ongea kwenye WhatsApp', li: 'Tutumie ujumbe LinkedIn', write: 'Tutumie ujumbe', back: 'Rudi',
    waText: 'Habari Golive, ningependa kuzungumza kuhusu tovuti.', book: 'Panga simu ya mipango',
    role: 'Mkurugenzi, Ubunifu na Teknolojia', online: 'Yupo sasa', away: 'Anajibu ndani ya siku moja ya kazi',
    qTitle: 'Simu ya bure ya mipango ya tovuti', qDesc: 'Simu ya bure ya dakika 30 kwenye Google Meet. Tunaangalia tovuti yako ya sasa kabla ya kuzungumza, kisha tunakubaliana hatua zinazofuata.',
    pick: 'Chagua siku', qCta: 'Chagua muda', qOpen: 'Panga simu ya mipango', qClose: 'Funga', teaser: 'Simu ya bure ya mipango', hours: 'Siku za kazi, saa 3 asubuhi hadi saa 11 jioni (EAT).',
  },
  fr: {
    chatTitle: 'Discuter avec notre équipe', chatSub: 'Choisissez comment nous joindre.', wa: 'Discuter sur WhatsApp', li: 'Nous écrire sur LinkedIn', write: 'Nous envoyer un message', back: 'Retour',
    waText: 'Bonjour Golive, j’aimerais parler d’un site web.', book: 'Réserver un appel',
    role: 'Directeur, Création et Technologie', online: 'Disponible', away: 'Réponse sous un jour ouvré',
    qTitle: 'Appel de planification gratuit', qDesc: 'Un appel gratuit de 30 minutes sur Google Meet. Nous regardons votre site actuel avant l’appel, puis nous convenons ensemble des prochaines étapes.',
    pick: 'Choisissez un jour', qCta: 'Choisir un horaire', qOpen: 'Réserver un appel', qClose: 'Fermer', teaser: 'Appel gratuit', hours: 'En semaine, de 9 h à 17 h, heure d’Afrique de l’Est.',
  },
  es: {
    chatTitle: 'Habla con nuestro equipo', chatSub: 'Elige cómo contactarnos.', wa: 'Chatear por WhatsApp', li: 'Escríbenos en LinkedIn', write: 'Envíanos un mensaje', back: 'Volver',
    waText: 'Hola Golive, me gustaría hablar de una web.', book: 'Reservar una llamada',
    role: 'Director, Creatividad y Tecnología', online: 'Disponible ahora', away: 'Responde en un día laborable',
    qTitle: 'Llamada de planificación gratuita', qDesc: 'Una llamada gratuita de 30 minutos por Google Meet. Revisamos tu web actual antes de hablar y acordamos contigo los siguientes pasos.',
    pick: 'Elige un día', qCta: 'Elegir hora', qOpen: 'Reservar una llamada', qClose: 'Cerrar', teaser: 'Llamada gratuita', hours: 'Días laborables, de 9:00 a 17:00, hora de África Oriental.',
  },
  de: {
    chatTitle: 'Chat mit unserem Team', chatSub: 'Wählen Sie, wie Sie uns erreichen.', wa: 'Per WhatsApp chatten', li: 'Auf LinkedIn schreiben', write: 'Nachricht senden', back: 'Zurück',
    waText: 'Hallo Golive, ich möchte über eine Website sprechen.', book: 'Planungsgespräch buchen',
    role: 'Direktor, Kreation und Technologie', online: 'Jetzt erreichbar', away: 'Antwort innerhalb eines Werktags',
    qTitle: 'Kostenloses Planungsgespräch', qDesc: 'Ein kostenloses 30-minütiges Gespräch über Google Meet. Wir sehen uns Ihre aktuelle Website vorher an und vereinbaren dann mit Ihnen die nächsten Schritte.',
    pick: 'Tag wählen', qCta: 'Uhrzeit wählen', qOpen: 'Planungsgespräch buchen', qClose: 'Schließen', teaser: 'Kostenloses Gespräch', hours: 'Werktags, 9 bis 17 Uhr ostafrikanischer Zeit.',
  },
  pl: {
    chatTitle: 'Napisz do naszego zespołu', chatSub: 'Wybierz, jak chcesz się z nami skontaktować.', wa: 'Czat na WhatsApp', li: 'Napisz na LinkedIn', write: 'Wyślij wiadomość', back: 'Wstecz',
    waText: 'Dzień dobry, chciałbym porozmawiać o stronie internetowej.', book: 'Umów rozmowę',
    role: 'Dyrektor ds. kreacji i technologii', online: 'Dostępny teraz', away: 'Odpowiedź w ciągu dnia roboczego',
    qTitle: 'Bezpłatna rozmowa planistyczna', qDesc: 'Bezpłatna 30-minutowa rozmowa przez Google Meet. Przed rozmową przeglądamy Twoją obecną stronę, a potem wspólnie ustalamy kolejne kroki.',
    pick: 'Wybierz dzień', qCta: 'Wybierz godzinę', qOpen: 'Umów rozmowę', qClose: 'Zamknij', teaser: 'Bezpłatna rozmowa', hours: 'Dni robocze, 9:00–17:00 czasu wschodnioafrykańskiego.',
  },
};

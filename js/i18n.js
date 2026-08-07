// i18n.js — UI-strenger for byggeren + felles strenger som gjenbrukes i eksporterte skjema
// Språk: no, en, de, es, pl, uk

const LANGS = [
    { code: 'no', name: 'Norsk' },
    { code: 'en', name: 'English' },
    { code: 'de', name: 'Deutsch' },
    { code: 'es', name: 'Español' },
    { code: 'pl', name: 'Polski' },
    { code: 'uk', name: 'Українська' }
];

// Små SVG-flagg (Windows viser ikke flagg-emoji, derfor SVG)
const FLAG_SVG = {
    no: '<svg viewBox="0 0 24 16" width="24" height="16"><rect width="24" height="16" fill="#ba0c2f"/><rect x="6" width="4" height="16" fill="#fff"/><rect y="6" width="24" height="4" fill="#fff"/><rect x="7" width="2" height="16" fill="#00205b"/><rect y="7" width="24" height="2" fill="#00205b"/></svg>',
    en: '<svg viewBox="0 0 24 16" width="24" height="16"><rect width="24" height="16" fill="#012169"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#fff" stroke-width="3"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#c8102e" stroke-width="1.4"/><rect x="10" width="4" height="16" fill="#fff"/><rect y="6" width="24" height="4" fill="#fff"/><rect x="11" width="2" height="16" fill="#c8102e"/><rect y="7" width="24" height="2" fill="#c8102e"/></svg>',
    de: '<svg viewBox="0 0 24 16" width="24" height="16"><rect width="24" height="16" fill="#000"/><rect y="5.33" width="24" height="5.33" fill="#dd0000"/><rect y="10.67" width="24" height="5.33" fill="#ffce00"/></svg>',
    es: '<svg viewBox="0 0 24 16" width="24" height="16"><rect width="24" height="16" fill="#aa151b"/><rect y="4" width="24" height="8" fill="#f1bf00"/></svg>',
    pl: '<svg viewBox="0 0 24 16" width="24" height="16"><rect width="24" height="16" fill="#fff"/><rect y="8" width="24" height="8" fill="#dc143c"/><rect width="24" height="16" fill="none" stroke="#ddd" stroke-width="0.5"/></svg>',
    uk: '<svg viewBox="0 0 24 16" width="24" height="16"><rect width="24" height="8" fill="#0057b7"/><rect y="8" width="24" height="8" fill="#ffd700"/></svg>'
};

// UI-tekster for byggeren
const UI = {
    appName:        { no: 'SkjemaFri', en: 'SkjemaFri', de: 'SkjemaFri', es: 'SkjemaFri', pl: 'SkjemaFri', uk: 'SkjemaFri' },
    tagline:        { no: 'Lag profesjonelle skjemaer gratis — last ned som HTML med innebygd PDF', en: 'Create professional forms for free — download as HTML with built-in PDF', de: 'Erstellen Sie professionelle Formulare kostenlos — als HTML mit integriertem PDF herunterladen', es: 'Cree formularios profesionales gratis — descargue como HTML con PDF integrado', pl: 'Twórz profesjonalne formularze za darmo — pobierz jako HTML z wbudowanym PDF', uk: 'Створюйте професійні форми безкоштовно — завантажуйте як HTML із вбудованим PDF' },
    heroTitle:      { no: 'Lag skjema på 2 minutter', en: 'Create a form in 2 minutes', de: 'Formular in 2 Minuten erstellen', es: 'Cree un formulario en 2 minutos', pl: 'Stwórz formularz w 2 minuty', uk: 'Створіть форму за 2 хвилини' },
    heroText:       { no: 'Velg en mal, tilpass feltene og last ned. Skjemaet er en helt vanlig HTML-fil som kan sendes på e-post, fylles ut i nettleseren og lastes ned som PDF. Mottakeren kan bytte språk med ett klikk.', en: 'Pick a template, customise the fields and download. The form is a plain HTML file that can be emailed, filled in a browser and downloaded as a PDF. The recipient can switch language with one click.', de: 'Vorlage wählen, Felder anpassen und herunterladen. Das Formular ist eine normale HTML-Datei, die per E-Mail versendet, im Browser ausgefüllt und als PDF heruntergeladen werden kann. Der Empfänger kann die Sprache mit einem Klick wechseln.', es: 'Elija una plantilla, personalice los campos y descargue. El formulario es un archivo HTML normal que se puede enviar por correo, rellenar en el navegador y descargar como PDF. El destinatario puede cambiar de idioma con un clic.', pl: 'Wybierz szablon, dostosuj pola i pobierz. Formularz to zwykły plik HTML, który można wysłać e-mailem, wypełnić w przeglądarce i pobrać jako PDF. Odbiorca może zmienić język jednym kliknięciem.', uk: 'Оберіть шаблон, налаштуйте поля та завантажте. Форма — це звичайний HTML-файл, який можна надіслати електронною поштою, заповнити у браузері та завантажити як PDF. Отримувач може змінити мову одним кліком.' },
    heroCta:        { no: 'Kom i gang — helt gratis', en: 'Get started — completely free', de: 'Loslegen — völlig kostenlos', es: 'Empezar — totalmente gratis', pl: 'Zacznij — całkowicie za darmo', uk: 'Почати — цілком безкоштовно' },
    feature1t:      { no: '100 % gratis', en: '100% free', de: '100 % kostenlos', es: '100 % gratis', pl: '100% za darmo', uk: '100% безкоштовно' },
    feature1x:      { no: 'Ingen konto, ingen betaling, ingen server. Alt skjer i nettleseren din.', en: 'No account, no payment, no server. Everything happens in your browser.', de: 'Kein Konto, keine Zahlung, kein Server. Alles passiert in Ihrem Browser.', es: 'Sin cuenta, sin pago, sin servidor. Todo ocurre en su navegador.', pl: 'Bez konta, bez płatności, bez serwera. Wszystko dzieje się w Twojej przeglądarce.', uk: 'Без облікового запису, без оплати, без сервера. Усе відбувається у вашому браузері.' },
    feature2t:      { no: '6 språk innebygd', en: '6 languages built in', de: '6 Sprachen integriert', es: '6 idiomas integrados', pl: '6 języków wbudowanych', uk: '6 вбудованих мов' },
    feature2x:      { no: 'Mottakeren fyller ut på sitt språk — du leser svaret på ditt. Bytt med flaggene.', en: 'The recipient fills in using their language — you read it in yours. Switch with the flags.', de: 'Der Empfänger füllt in seiner Sprache aus — Sie lesen es in Ihrer. Wechseln Sie mit den Flaggen.', es: 'El destinatario rellena en su idioma — usted lo lee en el suyo. Cambie con las banderas.', pl: 'Odbiorca wypełnia w swoim języku — Ty czytasz w swoim. Przełączaj flagami.', uk: 'Отримувач заповнює своєю мовою — ви читаєте своєю. Перемикайте прапорцями.' },
    feature3t:      { no: 'PDF med ett klikk', en: 'PDF in one click', de: 'PDF mit einem Klick', es: 'PDF con un clic', pl: 'PDF jednym kliknięciem', uk: 'PDF одним кліком' },
    feature3x:      { no: 'Ferdig utfylt skjema lastes ned som pen PDF, klar til arkivering.', en: 'The completed form downloads as a clean PDF, ready for archiving.', de: 'Das ausgefüllte Formular wird als sauberes PDF heruntergeladen, bereit zur Archivierung.', es: 'El formulario completado se descarga como un PDF limpio, listo para archivar.', pl: 'Wypełniony formularz pobiera się jako czytelny PDF, gotowy do archiwizacji.', uk: 'Заповнена форма завантажується як охайний PDF, готовий до архівування.' },
    step1:          { no: 'Velg mal', en: 'Choose template', de: 'Vorlage wählen', es: 'Elegir plantilla', pl: 'Wybierz szablon', uk: 'Оберіть шаблон' },
    step2:          { no: 'Tilpass innhold', en: 'Customise content', de: 'Inhalt anpassen', es: 'Personalizar contenido', pl: 'Dostosuj treść', uk: 'Налаштуйте вміст' },
    step3:          { no: 'Utseende', en: 'Appearance', de: 'Aussehen', es: 'Apariencia', pl: 'Wygląd', uk: 'Вигляд' },
    step4:          { no: 'Last ned', en: 'Download', de: 'Herunterladen', es: 'Descargar', pl: 'Pobierz', uk: 'Завантажити' },
    next:           { no: 'Neste', en: 'Next', de: 'Weiter', es: 'Siguiente', pl: 'Dalej', uk: 'Далі' },
    back:           { no: 'Tilbake', en: 'Back', de: 'Zurück', es: 'Atrás', pl: 'Wstecz', uk: 'Назад' },
    blankForm:      { no: 'Tomt skjema', en: 'Blank form', de: 'Leeres Formular', es: 'Formulario en blanco', pl: 'Pusty formularz', uk: 'Порожня форма' },
    blankFormX:     { no: 'Start fra bunnen av og bygg akkurat det du trenger', en: 'Start from scratch and build exactly what you need', de: 'Von Grund auf genau das bauen, was Sie brauchen', es: 'Empiece desde cero y construya justo lo que necesita', pl: 'Zacznij od zera i zbuduj dokładnie to, czego potrzebujesz', uk: 'Почніть з нуля та створіть саме те, що вам потрібно' },
    livePreview:    { no: 'Forhåndsvisning (slik ser mottakeren skjemaet)', en: 'Live preview (what the recipient sees)', de: 'Vorschau (so sieht der Empfänger das Formular)', es: 'Vista previa (lo que ve el destinatario)', pl: 'Podgląd (tak widzi to odbiorca)', uk: 'Попередній перегляд (як бачить отримувач)' },
    addSection:     { no: '+ Legg til seksjon', en: '+ Add section', de: '+ Abschnitt hinzufügen', es: '+ Añadir sección', pl: '+ Dodaj sekcję', uk: '+ Додати розділ' },
    addField:       { no: '+ Legg til felt', en: '+ Add field', de: '+ Feld hinzufügen', es: '+ Añadir campo', pl: '+ Dodaj pole', uk: '+ Додати поле' },
    sectionTitle:   { no: 'Seksjonstittel', en: 'Section title', de: 'Abschnittstitel', es: 'Título de sección', pl: 'Tytuł sekcji', uk: 'Назва розділу' },
    fieldLabel:     { no: 'Etikett', en: 'Label', de: 'Beschriftung', es: 'Etiqueta', pl: 'Etykieta', uk: 'Мітка' },
    fieldType:      { no: 'Felttype', en: 'Field type', de: 'Feldtyp', es: 'Tipo de campo', pl: 'Typ pola', uk: 'Тип поля' },
    required:       { no: 'Obligatorisk', en: 'Required', de: 'Pflichtfeld', es: 'Obligatorio', pl: 'Wymagane', uk: "Обов'язкове" },
    widthLabel:     { no: 'Bredde', en: 'Width', de: 'Breite', es: 'Ancho', pl: 'Szerokość', uk: 'Ширина' },
    widthFull:      { no: 'Full', en: 'Full', de: 'Voll', es: 'Completo', pl: 'Pełna', uk: 'Повна' },
    widthHalf:      { no: '1/2', en: '1/2', de: '1/2', es: '1/2', pl: '1/2', uk: '1/2' },
    widthThird:     { no: '1/3', en: '1/3', de: '1/3', es: '1/3', pl: '1/3', uk: '1/3' },
    options:        { no: 'Valg (ett per linje)', en: 'Options (one per line)', de: 'Optionen (eine pro Zeile)', es: 'Opciones (una por línea)', pl: 'Opcje (jedna na linię)', uk: 'Варіанти (один на рядок)' },
    translations:   { no: 'Oversettelser', en: 'Translations', de: 'Übersetzungen', es: 'Traducciones', pl: 'Tłumaczenia', uk: 'Переклади' },
    translationsHint:{ no: 'Malfelter er ferdig oversatt til alle 6 språk. Egne felter kan du oversette her — ellers vises teksten din på alle språk.', en: 'Template fields are pre-translated to all 6 languages. You can translate your own fields here — otherwise your text is shown in all languages.', de: 'Vorlagenfelder sind in alle 6 Sprachen übersetzt. Eigene Felder können Sie hier übersetzen — sonst wird Ihr Text in allen Sprachen angezeigt.', es: 'Los campos de plantilla ya están traducidos a los 6 idiomas. Puede traducir sus propios campos aquí — de lo contrario su texto se muestra en todos los idiomas.', pl: 'Pola szablonu są przetłumaczone na wszystkie 6 języków. Własne pola możesz przetłumaczyć tutaj — inaczej Twój tekst będzie widoczny we wszystkich językach.', uk: 'Поля шаблону вже перекладені всіма 6 мовами. Власні поля можна перекласти тут — інакше ваш текст показуватиметься всіма мовами.' },
    remove:         { no: 'Slett', en: 'Delete', de: 'Löschen', es: 'Eliminar', pl: 'Usuń', uk: 'Видалити' },
    formTitle:      { no: 'Skjematittel', en: 'Form title', de: 'Formulartitel', es: 'Título del formulario', pl: 'Tytuł formularza', uk: 'Назва форми' },
    formSubtitle:   { no: 'Undertittel', en: 'Subtitle', de: 'Untertitel', es: 'Subtítulo', pl: 'Podtytuł', uk: 'Підзаголовок' },
    logo:           { no: 'Logo (valgfritt)', en: 'Logo (optional)', de: 'Logo (optional)', es: 'Logotipo (opcional)', pl: 'Logo (opcjonalnie)', uk: 'Логотип (необов’язково)' },
    uploadLogo:     { no: 'Last opp logo', en: 'Upload logo', de: 'Logo hochladen', es: 'Subir logotipo', pl: 'Prześlij logo', uk: 'Завантажити логотип' },
    removeLogo:     { no: 'Fjern logo', en: 'Remove logo', de: 'Logo entfernen', es: 'Quitar logotipo', pl: 'Usuń logo', uk: 'Видалити логотип' },
    headerColor:    { no: 'Farge', en: 'Colour', de: 'Farbe', es: 'Color', pl: 'Kolor', uk: 'Колір' },
    defaultLang:    { no: 'Standardspråk for skjemaet', en: 'Default language of the form', de: 'Standardsprache des Formulars', es: 'Idioma predeterminado del formulario', pl: 'Domyślny język formularza', uk: 'Мова форми за замовчуванням' },
    downloadTitle:  { no: 'Skjemaet ditt er klart! 🎉', en: 'Your form is ready! 🎉', de: 'Ihr Formular ist fertig! 🎉', es: '¡Su formulario está listo! 🎉', pl: 'Twój formularz jest gotowy! 🎉', uk: 'Ваша форма готова! 🎉' },
    downloadText:   { no: 'Last ned HTML-filen og send den på e-post eller del den slik du vil. Mottakeren åpner den i nettleseren, fyller ut, og kan lagre som PDF eller sende tilbake en utfylt kopi.', en: 'Download the HTML file and email or share it any way you like. The recipient opens it in a browser, fills it in, and can save as PDF or send back a completed copy.', de: 'Laden Sie die HTML-Datei herunter und versenden oder teilen Sie sie beliebig. Der Empfänger öffnet sie im Browser, füllt sie aus und kann sie als PDF speichern oder eine ausgefüllte Kopie zurücksenden.', es: 'Descargue el archivo HTML y envíelo por correo o compártalo como quiera. El destinatario lo abre en un navegador, lo rellena y puede guardarlo como PDF o devolver una copia completada.', pl: 'Pobierz plik HTML i wyślij go e-mailem lub udostępnij w dowolny sposób. Odbiorca otwiera go w przeglądarce, wypełnia i może zapisać jako PDF lub odesłać wypełnioną kopię.', uk: 'Завантажте HTML-файл і надішліть його електронною поштою або поділіться будь-яким способом. Отримувач відкриває його у браузері, заповнює та може зберегти як PDF або надіслати назад заповнену копію.' },
    downloadHtml:   { no: '⬇ Last ned skjema (HTML)', en: '⬇ Download form (HTML)', de: '⬇ Formular herunterladen (HTML)', es: '⬇ Descargar formulario (HTML)', pl: '⬇ Pobierz formularz (HTML)', uk: '⬇ Завантажити форму (HTML)' },
    shareLink:      { no: '🔗 Kopier lenke til skjemaet', en: '🔗 Copy link to the form', de: '🔗 Link zum Formular kopieren', es: '🔗 Copiar enlace al formulario', pl: '🔗 Skopiuj link do formularza', uk: '🔗 Скопіювати посилання на форму' },
    shareLinkHint:  { no: 'Best for mobil og iPhone: lenken åpner skjemaet rett i nettleseren (Safari/Chrome) — ingen fil å laste ned. Hele skjemaet ligger komprimert i selve lenken. Merk: lenken virker først for andre når siden er publisert på internett.', en: 'Best for mobile and iPhone: the link opens the form straight in the browser (Safari/Chrome) — no file to download. The whole form is compressed into the link itself. Note: the link only works for others once the site is published on the internet.', de: 'Ideal für Handy und iPhone: Der Link öffnet das Formular direkt im Browser (Safari/Chrome) — keine Datei nötig. Das ganze Formular steckt komprimiert im Link. Hinweis: Der Link funktioniert für andere erst, wenn die Seite im Internet veröffentlicht ist.', es: 'Ideal para móvil y iPhone: el enlace abre el formulario directamente en el navegador (Safari/Chrome) — sin archivo que descargar. Todo el formulario va comprimido en el propio enlace. Nota: el enlace solo funciona para otros cuando el sitio está publicado en internet.', pl: 'Najlepsze na telefon i iPhone: link otwiera formularz bezpośrednio w przeglądarce (Safari/Chrome) — bez pobierania pliku. Cały formularz jest skompresowany w samym linku. Uwaga: link zadziała u innych dopiero, gdy strona będzie opublikowana w internecie.', uk: 'Найкраще для мобільних та iPhone: посилання відкриває форму прямо у браузері (Safari/Chrome) — без завантаження файлу. Уся форма стиснута в самому посиланні. Примітка: посилання працюватиме для інших лише після публікації сайту в інтернеті.' },
    copied:         { no: 'Lenke kopiert!', en: 'Link copied!', de: 'Link kopiert!', es: '¡Enlace copiado!', pl: 'Link skopiowany!', uk: 'Посилання скопійовано!' },
    openPreview:    { no: 'Åpne forhåndsvisning i ny fane', en: 'Open preview in new tab', de: 'Vorschau in neuem Tab öffnen', es: 'Abrir vista previa en nueva pestaña', pl: 'Otwórz podgląd w nowej karcie', uk: 'Відкрити перегляд у новій вкладці' },
    startOver:      { no: 'Lag et nytt skjema', en: 'Create a new form', de: 'Neues Formular erstellen', es: 'Crear un nuevo formulario', pl: 'Utwórz nowy formularz', uk: 'Створити нову форму' },
    draftRestored:  { no: 'Utkastet ditt ble gjenopprettet', en: 'Your draft was restored', de: 'Ihr Entwurf wurde wiederhergestellt', es: 'Su borrador fue restaurado', pl: 'Twój szkic został przywrócony', uk: 'Вашу чернетку відновлено' },
    tipTitle:       { no: 'Slik fungerer språkbyttet', en: 'How the language switch works', de: 'So funktioniert der Sprachwechsel', es: 'Así funciona el cambio de idioma', pl: 'Jak działa zmiana języka', uk: 'Як працює перемикання мови' },
    tipText:        { no: 'Alle spørsmål, valg og knapper er innebygd på 6 språk. Sender du skjemaet til en polsk kollega, fyller han ut på polsk, lagrer utfylt kopi og sender tilbake — du trykker på det norske flagget og leser alt på norsk. Fritekst som skrives inn beholder språket det ble skrevet på.', en: 'All questions, choices and buttons are embedded in 6 languages. Send the form to a Polish colleague — they fill it in Polish, save a completed copy and send it back; you click the Norwegian flag and read everything in Norwegian. Free text keeps the language it was written in.', de: 'Alle Fragen, Optionen und Schaltflächen sind in 6 Sprachen eingebettet. Senden Sie das Formular an einen polnischen Kollegen — er füllt es auf Polnisch aus, speichert eine Kopie und sendet sie zurück; Sie klicken auf die norwegische Flagge und lesen alles auf Norwegisch. Freitext behält die Sprache, in der er geschrieben wurde.', es: 'Todas las preguntas, opciones y botones están integrados en 6 idiomas. Envíe el formulario a un colega polaco: lo rellena en polaco, guarda una copia y la devuelve; usted pulsa la bandera noruega y lo lee todo en noruego. El texto libre conserva el idioma en que se escribió.', pl: 'Wszystkie pytania, opcje i przyciski są wbudowane w 6 językach. Wyślij formularz polskiemu koledze — wypełni go po polsku, zapisze kopię i odeśle; Ty klikniesz norweską flagę i przeczytasz wszystko po norwesku. Tekst dowolny zachowuje język, w którym został napisany.', uk: 'Усі запитання, варіанти та кнопки вбудовані 6 мовами. Надішліть форму польському колезі — він заповнить її польською, збереже копію та надішле назад; ви натиснете норвезький прапорець і прочитаєте все норвезькою. Вільний текст зберігає мову, якою його написано.' },
    catInput:       { no: 'Innfyllingsfelter', en: 'Input fields', de: 'Eingabefelder', es: 'Campos de entrada', pl: 'Pola wprowadzania', uk: 'Поля введення' },
    catChoice:      { no: 'Valgfelter', en: 'Choice fields', de: 'Auswahlfelder', es: 'Campos de selección', pl: 'Pola wyboru', uk: 'Поля вибору' },
    catMedia:       { no: 'Media', en: 'Media', de: 'Medien', es: 'Medios', pl: 'Media', uk: 'Медіа' },
    catPeople:      { no: 'Personer og signatur', en: 'People and signature', de: 'Personen und Unterschrift', es: 'Personas y firma', pl: 'Osoby i podpis', uk: 'Особи та підпис' },
    catLayout:      { no: 'Oppsett', en: 'Layout', de: 'Layout', es: 'Diseño', pl: 'Układ', uk: 'Макет' },
    paletteHint:    { no: 'Klikk for å legge til i valgt seksjon', en: 'Click to add to the selected section', de: 'Klicken, um zum gewählten Abschnitt hinzuzufügen', es: 'Haga clic para añadir a la sección seleccionada', pl: 'Kliknij, aby dodać do wybranej sekcji', uk: 'Клікніть, щоб додати до вибраного розділу' },
    ftText:         { no: 'Tekstfelt', en: 'Text field', de: 'Textfeld', es: 'Campo de texto', pl: 'Pole tekstowe', uk: 'Текстове поле' },
    ftEmail:        { no: 'E-post', en: 'Email', de: 'E-Mail', es: 'Correo', pl: 'E-mail', uk: 'Ел. пошта' },
    ftTel:          { no: 'Telefon', en: 'Phone', de: 'Telefon', es: 'Teléfono', pl: 'Telefon', uk: 'Телефон' },
    ftDate:         { no: 'Dato', en: 'Date', de: 'Datum', es: 'Fecha', pl: 'Data', uk: 'Дата' },
    ftNumber:       { no: 'Tall', en: 'Number', de: 'Zahl', es: 'Número', pl: 'Liczba', uk: 'Число' },
    ftTextarea:     { no: 'Langt svar', en: 'Long answer', de: 'Langer Text', es: 'Respuesta larga', pl: 'Długa odpowiedź', uk: 'Довга відповідь' },
    ftSelect:       { no: 'Nedtrekksliste', en: 'Dropdown', de: 'Dropdown', es: 'Desplegable', pl: 'Lista rozwijana', uk: 'Випадний список' },
    ftRadio:        { no: 'Ett valg (radio)', en: 'Single choice (radio)', de: 'Einfachauswahl', es: 'Opción única', pl: 'Jeden wybór', uk: 'Один вибір' },
    ftCheckbox:     { no: 'Flere valg (avkrysning)', en: 'Multiple choice (checkboxes)', de: 'Mehrfachauswahl', es: 'Opción múltiple', pl: 'Wiele wyborów', uk: 'Кілька виборів' },
    ftYesno:        { no: 'Ja / Nei', en: 'Yes / No', de: 'Ja / Nein', es: 'Sí / No', pl: 'Tak / Nie', uk: 'Так / Ні' },
    ftPhotos:       { no: 'Bildeopplasting', en: 'Photo upload', de: 'Foto-Upload', es: 'Subida de fotos', pl: 'Przesyłanie zdjęć', uk: 'Завантаження фото' },
    ftPersons:      { no: 'Personliste (flere personer)', en: 'People list (multiple people)', de: 'Personenliste (mehrere Personen)', es: 'Lista de personas (varias)', pl: 'Lista osób (wiele osób)', uk: 'Список осіб (декілька)' },
    ftSignatures:   { no: 'Signaturer (flere)', en: 'Signatures (multiple)', de: 'Unterschriften (mehrere)', es: 'Firmas (varias)', pl: 'Podpisy (wiele)', uk: 'Підписи (декілька)' },
    ftInfo:         { no: 'Infotekst', en: 'Info text', de: 'Infotext', es: 'Texto informativo', pl: 'Tekst informacyjny', uk: 'Інформаційний текст' }
};

// Strenger som bakes inn i det eksporterte skjemaet (runtime-tekster)
const RT = {
    downloadPdf:    { no: 'Last ned PDF', en: 'Download PDF', de: 'PDF herunterladen', es: 'Descargar PDF', pl: 'Pobierz PDF', uk: 'Завантажити PDF' },
    saveFilled:     { no: 'Lagre utfylt skjema', en: 'Save completed form', de: 'Ausgefülltes Formular speichern', es: 'Guardar formulario completado', pl: 'Zapisz wypełniony formularz', uk: 'Зберегти заповнену форму' },
    saveFilledHint: { no: 'Laster ned en kopi med svarene dine — send den tilbake på e-post', en: 'Downloads a copy with your answers — send it back by email', de: 'Lädt eine Kopie mit Ihren Antworten herunter — senden Sie sie per E-Mail zurück', es: 'Descarga una copia con sus respuestas — devuélvala por correo', pl: 'Pobiera kopię z Twoimi odpowiedziami — odeślij ją e-mailem', uk: 'Завантажує копію з вашими відповідями — надішліть її назад електронною поштою' },
    reset:          { no: 'Nullstill', en: 'Reset', de: 'Zurücksetzen', es: 'Restablecer', pl: 'Wyczyść', uk: 'Скинути' },
    resetConfirm:   { no: 'Er du sikker på at du vil slette alt du har fylt ut?', en: 'Are you sure you want to clear everything you have filled in?', de: 'Möchten Sie wirklich alles löschen, was Sie ausgefüllt haben?', es: '¿Seguro que quiere borrar todo lo que ha rellenado?', pl: 'Czy na pewno chcesz usunąć wszystko, co wypełniłeś?', uk: 'Ви впевнені, що хочете видалити все заповнене?' },
    yes:            { no: 'Ja', en: 'Yes', de: 'Ja', es: 'Sí', pl: 'Tak', uk: 'Так' },
    no_:            { no: 'Nei', en: 'No', de: 'Nein', es: 'No', pl: 'Nie', uk: 'Ні' },
    cancel:         { no: 'Avbryt', en: 'Cancel', de: 'Abbrechen', es: 'Cancelar', pl: 'Anuluj', uk: 'Скасувати' },
    confirm:        { no: 'Bekreft', en: 'Confirm', de: 'Bestätigen', es: 'Confirmar', pl: 'Potwierdź', uk: 'Підтвердити' },
    requiredMark:   { no: 'obligatorisk', en: 'required', de: 'Pflichtfeld', es: 'obligatorio', pl: 'wymagane', uk: "обов'язково" },
    fillRequired:   { no: 'Fyll ut alle obligatoriske felter (markert med *)', en: 'Fill in all required fields (marked with *)', de: 'Füllen Sie alle Pflichtfelder aus (mit * markiert)', es: 'Rellene todos los campos obligatorios (marcados con *)', pl: 'Wypełnij wszystkie wymagane pola (oznaczone *)', uk: "Заповніть усі обов'язкові поля (позначені *)" },
    addPhotos:      { no: '+ Legg til bilder', en: '+ Add photos', de: '+ Fotos hinzufügen', es: '+ Añadir fotos', pl: '+ Dodaj zdjęcia', uk: '+ Додати фото' },
    addPerson:      { no: '+ Legg til person', en: '+ Add person', de: '+ Person hinzufügen', es: '+ Añadir persona', pl: '+ Dodaj osobę', uk: '+ Додати особу' },
    personName:     { no: 'Navn', en: 'Name', de: 'Name', es: 'Nombre', pl: 'Imię i nazwisko', uk: "Ім'я та прізвище" },
    personRole:     { no: 'Firma / rolle', en: 'Company / role', de: 'Firma / Rolle', es: 'Empresa / cargo', pl: 'Firma / rola', uk: 'Компанія / роль' },
    addSignature:   { no: '+ Legg til signatur', en: '+ Add signature', de: '+ Unterschrift hinzufügen', es: '+ Añadir firma', pl: '+ Dodaj podpis', uk: '+ Додати підпис' },
    signHint:       { no: 'Signer med mus eller finger', en: 'Sign with mouse or finger', de: 'Mit Maus oder Finger unterschreiben', es: 'Firme con el ratón o el dedo', pl: 'Podpisz myszką lub palcem', uk: 'Підпишіться мишею або пальцем' },
    clearSig:       { no: 'Tøm signatur', en: 'Clear signature', de: 'Unterschrift löschen', es: 'Borrar firma', pl: 'Wyczyść podpis', uk: 'Очистити підпис' },
    removePhoto:    { no: 'Fjern', en: 'Remove', de: 'Entfernen', es: 'Quitar', pl: 'Usuń', uk: 'Видалити' },
    generatingPdf:  { no: 'Lager PDF …', en: 'Generating PDF …', de: 'PDF wird erstellt …', es: 'Generando PDF …', pl: 'Tworzenie PDF …', uk: 'Створення PDF …' },
    langNote:       { no: 'Bytt språk — svarene beholdes', en: 'Switch language — answers are kept', de: 'Sprache wechseln — Antworten bleiben erhalten', es: 'Cambiar idioma — se conservan las respuestas', pl: 'Zmień język — odpowiedzi zostają zachowane', uk: 'Змініть мову — відповіді зберігаються' },
    selectPlaceholder: { no: 'Velg …', en: 'Select …', de: 'Auswählen …', es: 'Seleccione …', pl: 'Wybierz …', uk: 'Оберіть …' },
    madeWith:       { no: 'Laget gratis med SkjemaFri', en: 'Made for free with SkjemaFri', de: 'Kostenlos erstellt mit SkjemaFri', es: 'Creado gratis con SkjemaFri', pl: 'Utworzono za darmo w SkjemaFri', uk: 'Створено безкоштовно у SkjemaFri' }
};

// Hjelper: hent streng på gitt språk med fallback
function pick(obj, lang, fallbackLang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj[fallbackLang || 'no'] || obj['*'] || Object.values(obj)[0] || '';
}

if (typeof module !== 'undefined') { module.exports = { LANGS, FLAG_SVG, UI, RT, pick }; }

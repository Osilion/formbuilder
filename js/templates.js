// templates.js — 10 ferdige maler, alle tekster på 6 språk (no/en/de/es/pl/uk)

const T = (no, en, de, es, pl, uk) => ({ no, en, de, es, pl, uk });

// ── Gjenbrukte etiketter ────────────────────────────────────────────────
const L_NAME      = T('Navn', 'Name', 'Name', 'Nombre', 'Imię i nazwisko', "Ім'я та прізвище");
const L_DATE      = T('Dato', 'Date', 'Datum', 'Fecha', 'Data', 'Дата');
const L_PROJECT   = T('Prosjektnavn', 'Project name', 'Projektname', 'Nombre del proyecto', 'Nazwa projektu', 'Назва проєкту');
const L_PROJNO    = T('Prosjektnummer', 'Project number', 'Projektnummer', 'Número de proyecto', 'Numer projektu', 'Номер проєкту');
const L_COMPANY   = T('Firma', 'Company', 'Firma', 'Empresa', 'Firma', 'Компанія');
const L_PHONE     = T('Telefon', 'Phone', 'Telefon', 'Teléfono', 'Telefon', 'Телефон');
const L_EMAIL     = T('E-post', 'Email', 'E-Mail', 'Correo electrónico', 'E-mail', 'Ел. пошта');
const L_ADDRESS   = T('Adresse', 'Address', 'Adresse', 'Dirección', 'Adres', 'Адреса');
const L_PLACE     = T('Sted', 'Location', 'Ort', 'Lugar', 'Miejsce', 'Місце');
const L_COMMENT   = T('Kommentar', 'Comment', 'Kommentar', 'Comentario', 'Komentarz', 'Коментар');
const L_DESC      = T('Beskrivelse', 'Description', 'Beschreibung', 'Descripción', 'Opis', 'Опис');
const L_PHOTOS    = T('Bilder', 'Photos', 'Fotos', 'Fotos', 'Zdjęcia', 'Фотографії');
const L_SIGNSEC   = T('Signatur', 'Signature', 'Unterschrift', 'Firma', 'Podpis', 'Підпис');
const L_SIGNNAME  = T('Signert av (navn)', 'Signed by (name)', 'Unterschrieben von (Name)', 'Firmado por (nombre)', 'Podpisano przez (imię i nazwisko)', 'Підписано (ім’я)');
const L_SIGNATURES= T('Signaturer', 'Signatures', 'Unterschriften', 'Firmas', 'Podpisy', 'Підписи');
const L_PARTICIP  = T('Deltakere', 'Participants', 'Teilnehmer', 'Participantes', 'Uczestnicy', 'Учасники');
const L_DONEBY    = T('Utført av', 'Carried out by', 'Durchgeführt von', 'Realizado por', 'Wykonane przez', 'Виконано');
const L_RESP      = T('Ansvarlig', 'Responsible', 'Verantwortlich', 'Responsable', 'Osoba odpowiedzialna', 'Відповідальний');
const L_CUSTOMER  = T('Kunde', 'Customer', 'Kunde', 'Cliente', 'Klient', 'Клієнт');
const L_GENINFO   = T('Generell informasjon', 'General information', 'Allgemeine Informationen', 'Información general', 'Informacje ogólne', 'Загальна інформація');
const L_DEVIATION = T('Avvik og kommentarer', 'Deviations and comments', 'Abweichungen und Kommentare', 'Desviaciones y comentarios', 'Odchylenia i komentarze', 'Відхилення та коментарі');
const L_QTY       = T('Antall', 'Quantity', 'Menge', 'Cantidad', 'Ilość', 'Кількість');
const L_DELDATE   = T('Ønsket leveringsdato', 'Requested delivery date', 'Gewünschtes Lieferdatum', 'Fecha de entrega deseada', 'Preferowana data dostawy', 'Бажана дата доставки');

let __fid = 0;
const F = (type, label, extra) => Object.assign({ id: 'f' + (++__fid), type, label, required: false, span: 1 }, extra || {});

// ── Maler ───────────────────────────────────────────────────────────────
const TEMPLATES = [

{
    id: 'sluttdok', icon: '📷', color: '#f06c09',
    name: T('Sluttdokumentasjon', 'Final documentation', 'Abschlussdokumentation', 'Documentación final', 'Dokumentacja końcowa', 'Підсумкова документація'),
    desc: T('Dokumenter ferdig arbeid med beskrivelse og bilder', 'Document completed work with description and photos', 'Fertige Arbeiten mit Beschreibung und Fotos dokumentieren', 'Documente el trabajo terminado con descripción y fotos', 'Udokumentuj zakończone prace z opisem i zdjęciami', 'Задокументуйте виконані роботи з описом і фото'),
    sections: [
        { title: L_GENINFO, fields: [
            F('text', L_PROJECT, { required: true, span: 2 }),
            F('text', L_PROJNO, { required: true }),
            F('text', L_CUSTOMER, { span: 2 }),
            F('date', L_DATE, { required: true }),
            F('text', L_ADDRESS, { span: 2 }),
            F('text', L_DONEBY, { required: true })
        ]},
        { title: T('Utført arbeid', 'Work carried out', 'Ausgeführte Arbeiten', 'Trabajo realizado', 'Wykonane prace', 'Виконані роботи'), fields: [
            F('textarea', T('Beskrivelse av utført arbeid', 'Description of work carried out', 'Beschreibung der ausgeführten Arbeiten', 'Descripción del trabajo realizado', 'Opis wykonanych prac', 'Опис виконаних робіт'), { required: true, span: 3 }),
            F('textarea', T('Gjenstående arbeid / merknader', 'Remaining work / notes', 'Restarbeiten / Anmerkungen', 'Trabajo pendiente / notas', 'Pozostałe prace / uwagi', 'Незавершені роботи / примітки'), { span: 3 }),
            F('yesno', T('Er alt arbeid utført iht. tegninger og beskrivelse?', 'Has all work been carried out according to drawings and specification?', 'Wurden alle Arbeiten gemäß Zeichnungen und Beschreibung ausgeführt?', '¿Se ha realizado todo el trabajo según los planos y la especificación?', 'Czy wszystkie prace wykonano zgodnie z rysunkami i specyfikacją?', 'Чи всі роботи виконано згідно з кресленнями та специфікацією?'), { required: true, span: 3 }),
            F('yesno', T('Er det registrert avvik?', 'Have any deviations been recorded?', 'Wurden Abweichungen festgestellt?', '¿Se han registrado desviaciones?', 'Czy odnotowano odchylenia?', 'Чи зафіксовано відхилення?'), { span: 3 })
        ]},
        { title: T('Bildedokumentasjon', 'Photo documentation', 'Fotodokumentation', 'Documentación fotográfica', 'Dokumentacja zdjęciowa', 'Фотодокументація'), fields: [
            F('photos', T('Bilder av utført arbeid', 'Photos of completed work', 'Fotos der ausgeführten Arbeiten', 'Fotos del trabajo terminado', 'Zdjęcia wykonanych prac', 'Фото виконаних робіт'), { span: 3 })
        ]},
        { title: L_SIGNSEC, fields: [
            F('signatures', L_SIGNATURES, { required: true, span: 3 })
        ]}
    ]
},

{
    id: 'montasje', icon: '🔧', color: '#1565c0',
    name: T('Montasjekontroll', 'Installation inspection', 'Montagekontrolle', 'Control de montaje', 'Kontrola montażu', 'Контроль монтажу'),
    desc: T('Sjekkliste for kontroll av utført montasje', 'Checklist for inspecting completed installation', 'Checkliste zur Kontrolle der Montage', 'Lista de control del montaje realizado', 'Lista kontrolna wykonanego montażu', 'Контрольний список виконаного монтажу'),
    sections: [
        { title: L_GENINFO, fields: [
            F('text', L_PROJECT, { required: true, span: 2 }),
            F('date', L_DATE, { required: true }),
            F('text', T('Montør', 'Installer', 'Monteur', 'Instalador', 'Monter', 'Монтажник'), { required: true, span: 2 }),
            F('text', L_PLACE, {})
        ]},
        { title: T('Kontrollpunkter', 'Inspection points', 'Kontrollpunkte', 'Puntos de control', 'Punkty kontrolne', 'Пункти контролю'), fields: [
            F('yesno', T('Montert iht. tegning og monteringsanvisning?', 'Installed according to drawing and instructions?', 'Gemäß Zeichnung und Anleitung montiert?', '¿Montado según plano e instrucciones?', 'Zamontowano zgodnie z rysunkiem i instrukcją?', 'Змонтовано згідно з кресленням та інструкцією?'), { required: true, span: 3 }),
            F('yesno', T('Festemidler kontrollert og ettertrukket?', 'Fasteners checked and re-tightened?', 'Befestigungen geprüft und nachgezogen?', '¿Fijaciones comprobadas y reapretadas?', 'Elementy mocujące sprawdzone i dokręcone?', 'Кріплення перевірено та підтягнуто?'), { required: true, span: 3 }),
            F('yesno', T('Tilkoblinger kontrollert?', 'Connections checked?', 'Anschlüsse geprüft?', '¿Conexiones comprobadas?', 'Połączenia sprawdzone?', "З'єднання перевірено?"), { required: true, span: 3 }),
            F('yesno', T('Merking utført?', 'Labelling completed?', 'Kennzeichnung durchgeführt?', '¿Etiquetado realizado?', 'Oznakowanie wykonane?', 'Маркування виконано?'), { span: 3 }),
            F('yesno', T('Området ryddet og rengjort?', 'Area tidied and cleaned?', 'Bereich aufgeräumt und gereinigt?', '¿Zona ordenada y limpia?', 'Teren uporządkowany i wyczyszczony?', 'Територію прибрано та очищено?'), { span: 3 })
        ]},
        { title: L_DEVIATION, fields: [
            F('textarea', T('Beskriv eventuelle avvik', 'Describe any deviations', 'Eventuelle Abweichungen beschreiben', 'Describa cualquier desviación', 'Opisz ewentualne odchylenia', 'Опишіть можливі відхилення'), { span: 3 }),
            F('photos', T('Bilder av avvik', 'Photos of deviations', 'Fotos der Abweichungen', 'Fotos de desviaciones', 'Zdjęcia odchyleń', 'Фото відхилень'), { span: 3 })
        ]},
        { title: L_SIGNSEC, fields: [
            F('signatures', L_SIGNATURES, { required: true, span: 3 })
        ]}
    ]
},

{
    id: 'sja', icon: '⚠️', color: '#c62828',
    name: T('SJA — Sikker jobbanalyse', 'JSA — Job safety analysis', 'SJA — Sichere Arbeitsanalyse', 'AST — Análisis de seguridad', 'BAP — Bezpieczna analiza pracy', 'АБР — Аналіз безпеки робіт'),
    desc: T('Identifiser farer og tiltak før arbeidet starter', 'Identify hazards and measures before work starts', 'Gefahren und Maßnahmen vor Arbeitsbeginn identifizieren', 'Identifique peligros y medidas antes de empezar', 'Zidentyfikuj zagrożenia i środki przed rozpoczęciem pracy', 'Визначте небезпеки та заходи перед початком робіт'),
    sections: [
        { title: L_GENINFO, fields: [
            F('text', T('Arbeidsoppgave', 'Work task', 'Arbeitsaufgabe', 'Tarea de trabajo', 'Zadanie robocze', 'Робоче завдання'), { required: true, span: 2 }),
            F('date', L_DATE, { required: true }),
            F('text', L_PLACE, { required: true, span: 2 }),
            F('text', L_RESP, { required: true }),
            F('persons', L_PARTICIP, { required: true, span: 3 })
        ]},
        { title: T('Risikovurdering', 'Risk assessment', 'Risikobewertung', 'Evaluación de riesgos', 'Ocena ryzyka', 'Оцінка ризиків'), fields: [
            F('checkbox', T('Identifiserte farer', 'Identified hazards', 'Identifizierte Gefahren', 'Peligros identificados', 'Zidentyfikowane zagrożenia', 'Виявлені небезпеки'), { span: 3, options: [
                T('Fall fra høyde', 'Fall from height', 'Absturz aus der Höhe', 'Caída desde altura', 'Upadek z wysokości', 'Падіння з висоти'),
                T('Elektrisk fare', 'Electrical hazard', 'Elektrische Gefahr', 'Riesgo eléctrico', 'Zagrożenie elektryczne', 'Електрична небезпека'),
                T('Kjemikalier', 'Chemicals', 'Chemikalien', 'Productos químicos', 'Chemikalia', 'Хімічні речовини'),
                T('Tunge løft', 'Heavy lifting', 'Schweres Heben', 'Cargas pesadas', 'Ciężkie podnoszenie', 'Важкі підйоми'),
                T('Varmt arbeid', 'Hot work', 'Heißarbeiten', 'Trabajo en caliente', 'Prace gorące', 'Вогневі роботи'),
                T('Maskiner / roterende utstyr', 'Machinery / rotating equipment', 'Maschinen / rotierende Teile', 'Maquinaria / equipos rotativos', 'Maszyny / urządzenia obrotowe', 'Машини / обертове обладнання'),
                T('Trafikk / kjøretøy', 'Traffic / vehicles', 'Verkehr / Fahrzeuge', 'Tráfico / vehículos', 'Ruch / pojazdy', 'Транспорт / техніка'),
                T('Annet', 'Other', 'Sonstiges', 'Otro', 'Inne', 'Інше')
            ]}),
            F('textarea', T('Beskrivelse av farene', 'Description of the hazards', 'Beschreibung der Gefahren', 'Descripción de los peligros', 'Opis zagrożeń', 'Опис небезпек'), { required: true, span: 3 }),
            F('textarea', T('Tiltak for å redusere risiko', 'Measures to reduce risk', 'Maßnahmen zur Risikominderung', 'Medidas para reducir el riesgo', 'Środki ograniczające ryzyko', 'Заходи зі зниження ризику'), { required: true, span: 3 })
        ]},
        { title: T('Verneutstyr og konklusjon', 'PPE and conclusion', 'Schutzausrüstung und Fazit', 'EPI y conclusión', 'ŚOI i wnioski', 'ЗІЗ та висновок'), fields: [
            F('checkbox', T('Påkrevd verneutstyr', 'Required PPE', 'Erforderliche Schutzausrüstung', 'EPI requerido', 'Wymagane ŚOI', 'Необхідні ЗІЗ'), { span: 3, options: [
                T('Hjelm', 'Helmet', 'Helm', 'Casco', 'Kask', 'Каска'),
                T('Vernebriller', 'Safety glasses', 'Schutzbrille', 'Gafas de seguridad', 'Okulary ochronne', 'Захисні окуляри'),
                T('Hansker', 'Gloves', 'Handschuhe', 'Guantes', 'Rękawice', 'Рукавиці'),
                T('Hørselvern', 'Hearing protection', 'Gehörschutz', 'Protección auditiva', 'Ochrona słuchu', 'Захист слуху'),
                T('Fallsikring', 'Fall protection', 'Absturzsicherung', 'Protección anticaídas', 'Zabezpieczenie przed upadkiem', 'Захист від падіння'),
                T('Vernesko', 'Safety shoes', 'Sicherheitsschuhe', 'Calzado de seguridad', 'Obuwie ochronne', 'Захисне взуття')
            ]}),
            F('yesno', T('Kan arbeidet utføres sikkert?', 'Can the work be carried out safely?', 'Kann die Arbeit sicher ausgeführt werden?', '¿Se puede realizar el trabajo de forma segura?', 'Czy pracę można wykonać bezpiecznie?', 'Чи можна виконати роботу безпечно?'), { required: true, span: 3 })
        ]},
        { title: L_SIGNSEC, fields: [
            F('signatures', L_SIGNATURES, { required: true, span: 3 })
        ]}
    ]
},

{
    id: 'innkjop', icon: '🛒', color: '#2e7d32',
    name: T('Innkjøpsskjema', 'Purchase request', 'Einkaufsformular', 'Solicitud de compra', 'Wniosek zakupowy', 'Заявка на закупівлю'),
    desc: T('Be om innkjøp av varer eller tjenester', 'Request purchase of goods or services', 'Einkauf von Waren oder Dienstleistungen anfordern', 'Solicite la compra de bienes o servicios', 'Poproś o zakup towarów lub usług', 'Запит на закупівлю товарів чи послуг'),
    sections: [
        { title: T('Bestiller', 'Requested by', 'Besteller', 'Solicitante', 'Zamawiający', 'Замовник'), fields: [
            F('text', L_NAME, { required: true, span: 2 }),
            F('date', L_DATE, { required: true }),
            F('text', T('Avdeling', 'Department', 'Abteilung', 'Departamento', 'Dział', 'Відділ'), { span: 2 }),
            F('text', L_PROJNO, {})
        ]},
        { title: T('Varer / tjenester', 'Goods / services', 'Waren / Dienstleistungen', 'Bienes / servicios', 'Towary / usługi', 'Товари / послуги'), fields: [
            F('text', T('Leverandør', 'Supplier', 'Lieferant', 'Proveedor', 'Dostawca', 'Постачальник'), { span: 2 }),
            F('number', T('Estimert pris', 'Estimated price', 'Geschätzter Preis', 'Precio estimado', 'Szacowana cena', 'Орієнтовна ціна'), {}),
            F('textarea', T('Beskrivelse av varer/tjenester (inkl. antall og artikkelnr.)', 'Description of goods/services (incl. quantity and item no.)', 'Beschreibung der Waren/Dienstleistungen (inkl. Menge und Artikelnr.)', 'Descripción de bienes/servicios (incl. cantidad y n.º de artículo)', 'Opis towarów/usług (z ilością i nr artykułu)', 'Опис товарів/послуг (з кількістю та артикулом)'), { required: true, span: 3 }),
            F('date', L_DELDATE, {}),
            F('radio', T('Prioritet', 'Priority', 'Priorität', 'Prioridad', 'Priorytet', 'Пріоритет'), { span: 2, options: [
                T('Normal', 'Normal', 'Normal', 'Normal', 'Normalny', 'Звичайний'),
                T('Haster', 'Urgent', 'Dringend', 'Urgente', 'Pilne', 'Терміново'),
                T('Kritisk', 'Critical', 'Kritisch', 'Crítico', 'Krytyczne', 'Критично')
            ]})
        ]},
        { title: T('Godkjenning', 'Approval', 'Genehmigung', 'Aprobación', 'Zatwierdzenie', 'Затвердження'), fields: [
            F('text', T('Godkjent av', 'Approved by', 'Genehmigt von', 'Aprobado por', 'Zatwierdzone przez', 'Затверджено'), { span: 2 }),
            F('date', L_DATE, {}),
            F('textarea', L_COMMENT, { span: 3 })
        ]}
    ]
},

{
    id: 'bestilling', icon: '📦', color: '#f06c09',
    name: T('Bestillingsskjema', 'Order form', 'Bestellformular', 'Formulario de pedido', 'Formularz zamówienia', 'Форма замовлення'),
    desc: T('La kunder sende bestillinger med kontaktinfo og detaljer', 'Let customers submit orders with contact info and details', 'Kunden Bestellungen mit Kontaktdaten senden lassen', 'Permita a los clientes enviar pedidos con datos de contacto', 'Pozwól klientom składać zamówienia z danymi kontaktowymi', 'Дозвольте клієнтам надсилати замовлення з контактами'),
    sections: [
        { title: T('Kundeinformasjon', 'Customer information', 'Kundeninformationen', 'Información del cliente', 'Dane klienta', 'Інформація про клієнта'), fields: [
            F('text', L_COMPANY, { required: true, span: 2 }),
            F('text', T('Kontaktperson', 'Contact person', 'Ansprechpartner', 'Persona de contacto', 'Osoba kontaktowa', 'Контактна особа'), { required: true }),
            F('email', L_EMAIL, { required: true, span: 2 }),
            F('tel', L_PHONE, { required: true }),
            F('text', T('Leveringsadresse', 'Delivery address', 'Lieferadresse', 'Dirección de entrega', 'Adres dostawy', 'Адреса доставки'), { span: 3 })
        ]},
        { title: T('Bestilling', 'Order', 'Bestellung', 'Pedido', 'Zamówienie', 'Замовлення'), fields: [
            F('textarea', T('Produkt / tjeneste som bestilles', 'Product / service being ordered', 'Bestelltes Produkt / Dienstleistung', 'Producto / servicio solicitado', 'Zamawiany produkt / usługa', 'Замовлений товар / послуга'), { required: true, span: 3 }),
            F('number', L_QTY, {}),
            F('date', L_DELDATE, {}),
            F('radio', T('Prioritet', 'Priority', 'Priorität', 'Prioridad', 'Priorytet', 'Пріоритет'), { options: [
                T('Normal', 'Normal', 'Normal', 'Normal', 'Normalny', 'Звичайний'),
                T('Haster', 'Urgent', 'Dringend', 'Urgente', 'Pilne', 'Терміново')
            ]}),
            F('textarea', T('Tilleggsopplysninger', 'Additional information', 'Zusätzliche Angaben', 'Información adicional', 'Informacje dodatkowe', 'Додаткова інформація'), { span: 3 })
        ]}
    ]
},

{
    id: 'hmsreg', icon: '🦺', color: '#00695c',
    name: T('HMS-registrering', 'HSE registration', 'HSE-Registrierung', 'Registro de PRL', 'Rejestracja BHP', 'Реєстрація ОП'),
    desc: T('Registrer personell med HMS-kort og sikkerhetskurs', 'Register personnel with HSE card and safety training', 'Personal mit HSE-Karte und Sicherheitskursen registrieren', 'Registre personal con tarjeta de PRL y cursos de seguridad', 'Zarejestruj personel z kartą BHP i szkoleniami', 'Зареєструйте персонал із карткою ОП та навчанням'),
    sections: [
        { title: T('Personopplysninger', 'Personal details', 'Persönliche Angaben', 'Datos personales', 'Dane osobowe', 'Особисті дані'), fields: [
            F('text', L_NAME, { required: true, span: 2 }),
            F('date', T('Fødselsdato', 'Date of birth', 'Geburtsdatum', 'Fecha de nacimiento', 'Data urodzenia', 'Дата народження'), { required: true }),
            F('text', L_COMPANY, { required: true, span: 2 }),
            F('tel', L_PHONE, { required: true }),
            F('text', T('HMS-kortnummer', 'HSE card number', 'HSE-Kartennummer', 'Número de tarjeta PRL', 'Numer karty BHP', 'Номер картки ОП'), { required: true, span: 2 }),
            F('email', L_EMAIL, {})
        ]},
        { title: T('Prosjekt', 'Project', 'Projekt', 'Proyecto', 'Projekt', 'Проєкт'), fields: [
            F('text', L_PROJECT, { required: true, span: 2 }),
            F('date', T('Startdato', 'Start date', 'Startdatum', 'Fecha de inicio', 'Data rozpoczęcia', 'Дата початку'), { required: true }),
            F('text', T('Rolle / arbeidsoppgaver', 'Role / work tasks', 'Rolle / Aufgaben', 'Rol / tareas', 'Rola / zadania', 'Роль / завдання'), { span: 3 })
        ]},
        { title: T('Kurs og dokumentasjon', 'Training and documentation', 'Kurse und Nachweise', 'Cursos y documentación', 'Szkolenia i dokumentacja', 'Навчання та документація'), fields: [
            F('yesno', T('Er sikkerhetsopplæring gjennomført?', 'Has safety training been completed?', 'Wurde die Sicherheitsschulung absolviert?', '¿Se ha completado la formación en seguridad?', 'Czy ukończono szkolenie BHP?', 'Чи пройдено навчання з безпеки?'), { required: true, span: 3 }),
            F('checkbox', T('Gjennomførte kurs', 'Completed courses', 'Absolvierte Kurse', 'Cursos completados', 'Ukończone kursy', 'Пройдені курси'), { span: 3, options: [
                T('Fallsikring', 'Fall protection', 'Absturzsicherung', 'Protección anticaídas', 'Praca na wysokości', 'Захист від падіння'),
                T('Varme arbeider', 'Hot work', 'Heißarbeiten', 'Trabajos en caliente', 'Prace gorące', 'Вогневі роботи'),
                T('Stillasbruk', 'Scaffolding use', 'Gerüstnutzung', 'Uso de andamios', 'Praca na rusztowaniach', 'Робота з риштуваннями'),
                T('Truck', 'Forklift', 'Stapler', 'Carretilla elevadora', 'Wózek widłowy', 'Навантажувач'),
                T('Personløfter / lift', 'Aerial lift', 'Hubarbeitsbühne', 'Plataforma elevadora', 'Podnośnik', 'Підйомник'),
                T('Førstehjelp', 'First aid', 'Erste Hilfe', 'Primeros auxilios', 'Pierwsza pomoc', 'Перша допомога')
            ]}),
            F('textarea', L_COMMENT, { span: 3 })
        ]}
    ]
},

{
    id: 'avvik', icon: '🚨', color: '#c62828',
    name: T('Avviksmelding', 'Deviation report', 'Abweichungsmeldung', 'Informe de desviación', 'Zgłoszenie odchylenia', 'Повідомлення про відхилення'),
    desc: T('Meld avvik innen HMS, kvalitet eller miljø — med bilder', 'Report HSE, quality or environmental deviations — with photos', 'HSE-, Qualitäts- oder Umweltabweichungen melden — mit Fotos', 'Informe desviaciones de PRL, calidad o medio ambiente — con fotos', 'Zgłoś odchylenia BHP, jakości lub środowiska — ze zdjęciami', 'Повідомте про відхилення з ОП, якості чи довкілля — з фото'),
    sections: [
        { title: L_GENINFO, fields: [
            F('text', T('Meldt av', 'Reported by', 'Gemeldet von', 'Notificado por', 'Zgłoszone przez', 'Повідомив'), { required: true, span: 2 }),
            F('date', L_DATE, { required: true }),
            F('text', T('Sted / prosjekt', 'Location / project', 'Ort / Projekt', 'Lugar / proyecto', 'Miejsce / projekt', 'Місце / проєкт'), { required: true, span: 3 })
        ]},
        { title: T('Avviket', 'The deviation', 'Die Abweichung', 'La desviación', 'Odchylenie', 'Відхилення'), fields: [
            F('radio', T('Type avvik', 'Type of deviation', 'Art der Abweichung', 'Tipo de desviación', 'Rodzaj odchylenia', 'Тип відхилення'), { required: true, span: 3, options: [
                T('HMS / personskade', 'HSE / personal injury', 'HSE / Personenschaden', 'PRL / lesión personal', 'BHP / obrażenia', 'ОП / травма'),
                T('Nestenulykke', 'Near miss', 'Beinaheunfall', 'Cuasi accidente', 'Zdarzenie potencjalnie wypadkowe', 'Небезпечна подія'),
                T('Kvalitet', 'Quality', 'Qualität', 'Calidad', 'Jakość', 'Якість'),
                T('Miljø', 'Environment', 'Umwelt', 'Medio ambiente', 'Środowisko', 'Довкілля'),
                T('Annet', 'Other', 'Sonstiges', 'Otro', 'Inne', 'Інше')
            ]}),
            F('radio', T('Alvorlighetsgrad', 'Severity', 'Schweregrad', 'Gravedad', 'Stopień powagi', 'Ступінь серйозності'), { required: true, span: 3, options: [
                T('Lav', 'Low', 'Niedrig', 'Baja', 'Niski', 'Низький'),
                T('Middels', 'Medium', 'Mittel', 'Media', 'Średni', 'Середній'),
                T('Høy', 'High', 'Hoch', 'Alta', 'Wysoki', 'Високий')
            ]}),
            F('textarea', T('Beskrivelse av avviket', 'Description of the deviation', 'Beschreibung der Abweichung', 'Descripción de la desviación', 'Opis odchylenia', 'Опис відхилення'), { required: true, span: 3 }),
            F('textarea', T('Umiddelbare tiltak som er gjort', 'Immediate measures taken', 'Sofortmaßnahmen', 'Medidas inmediatas tomadas', 'Podjęte działania natychmiastowe', 'Вжиті негайні заходи'), { span: 3 }),
            F('photos', T('Bilder av avviket', 'Photos of the deviation', 'Fotos der Abweichung', 'Fotos de la desviación', 'Zdjęcia odchylenia', 'Фото відхилення'), { span: 3 })
        ]},
        { title: T('Oppfølging', 'Follow-up', 'Nachverfolgung', 'Seguimiento', 'Działania następcze', 'Подальші дії'), fields: [
            F('text', L_RESP, { span: 2 }),
            F('date', T('Frist', 'Deadline', 'Frist', 'Plazo', 'Termin', 'Термін'), {})
        ]}
    ]
},

{
    id: 'timeliste', icon: '⏱️', color: '#4527a0',
    name: T('Timeliste', 'Timesheet', 'Stundenzettel', 'Hoja de horas', 'Karta godzin', 'Табель робочого часу'),
    desc: T('Registrer arbeidstimer per dag for en uke', 'Record working hours per day for one week', 'Arbeitsstunden pro Tag für eine Woche erfassen', 'Registre horas de trabajo por día durante una semana', 'Rejestruj godziny pracy dziennie przez tydzień', 'Фіксуйте робочі години щодня протягом тижня'),
    sections: [
        { title: T('Ansatt', 'Employee', 'Mitarbeiter', 'Empleado', 'Pracownik', 'Працівник'), fields: [
            F('text', L_NAME, { required: true, span: 2 }),
            F('text', L_COMPANY, {}),
            F('text', L_PROJECT, { required: true, span: 2 }),
            F('text', T('Ukenummer', 'Week number', 'Kalenderwoche', 'Número de semana', 'Numer tygodnia', 'Номер тижня'), { required: true })
        ]},
        { title: T('Timer per dag', 'Hours per day', 'Stunden pro Tag', 'Horas por día', 'Godziny dziennie', 'Години на день'), fields: [
            F('number', T('Mandag', 'Monday', 'Montag', 'Lunes', 'Poniedziałek', 'Понеділок'), {}),
            F('number', T('Tirsdag', 'Tuesday', 'Dienstag', 'Martes', 'Wtorek', 'Вівторок'), {}),
            F('number', T('Onsdag', 'Wednesday', 'Mittwoch', 'Miércoles', 'Środa', 'Середа'), {}),
            F('number', T('Torsdag', 'Thursday', 'Donnerstag', 'Jueves', 'Czwartek', 'Четвер'), {}),
            F('number', T('Fredag', 'Friday', 'Freitag', 'Viernes', 'Piątek', "П'ятниця"), {}),
            F('number', T('Lørdag', 'Saturday', 'Samstag', 'Sábado', 'Sobota', 'Субота'), {}),
            F('number', T('Søndag', 'Sunday', 'Sonntag', 'Domingo', 'Niedziela', 'Неділя'), {}),
            F('number', T('Overtidstimer totalt', 'Total overtime hours', 'Überstunden gesamt', 'Horas extra totales', 'Nadgodziny łącznie', 'Загалом понаднормових'), {}),
            F('number', T('Sum timer', 'Total hours', 'Stunden gesamt', 'Horas totales', 'Suma godzin', 'Всього годин'), {}),
            F('textarea', T('Beskrivelse av arbeidet', 'Description of the work', 'Beschreibung der Arbeit', 'Descripción del trabajo', 'Opis pracy', 'Опис роботи'), { span: 3 })
        ]},
        { title: T('Attestering', 'Approval', 'Bestätigung', 'Aprobación', 'Zatwierdzenie', 'Затвердження'), fields: [
            F('text', T('Attestert av', 'Approved by', 'Bestätigt von', 'Aprobado por', 'Zatwierdzone przez', 'Затверджено'), { span: 2 }),
            F('date', L_DATE, {})
        ]}
    ]
},

{
    id: 'vernerunde', icon: '🔍', color: '#00695c',
    name: T('Vernerunde', 'Safety inspection round', 'Sicherheitsbegehung', 'Ronda de seguridad', 'Przegląd BHP', 'Обхід з охорони праці'),
    desc: T('Sjekkliste for vernerunde på arbeidsplassen', 'Checklist for a workplace safety round', 'Checkliste für die Sicherheitsbegehung', 'Lista de control para ronda de seguridad', 'Lista kontrolna przeglądu BHP', 'Контрольний список обходу з ОП'),
    sections: [
        { title: L_GENINFO, fields: [
            F('text', T('Prosjekt / arbeidsplass', 'Project / workplace', 'Projekt / Arbeitsplatz', 'Proyecto / lugar de trabajo', 'Projekt / miejsce pracy', 'Проєкт / робоче місце'), { required: true, span: 2 }),
            F('date', L_DATE, { required: true }),
            F('persons', L_PARTICIP, { span: 3 })
        ]},
        { title: T('Sjekkpunkter', 'Checkpoints', 'Prüfpunkte', 'Puntos de control', 'Punkty kontrolne', 'Пункти перевірки'), fields: [
            F('yesno', T('Orden og ryddighet OK?', 'Order and tidiness OK?', 'Ordnung und Sauberkeit OK?', '¿Orden y limpieza OK?', 'Porządek i czystość OK?', 'Порядок і чистота OK?'), { required: true, span: 3 }),
            F('yesno', T('Adkomstveier og rømningsveier sikret?', 'Access and escape routes secured?', 'Zugangs- und Fluchtwege gesichert?', '¿Vías de acceso y evacuación aseguradas?', 'Drogi dostępu i ewakuacji zabezpieczone?', 'Шляхи доступу та евакуації забезпечені?'), { required: true, span: 3 }),
            F('yesno', T('Stillas og stiger i orden?', 'Scaffolding and ladders in order?', 'Gerüste und Leitern in Ordnung?', '¿Andamios y escaleras en orden?', 'Rusztowania i drabiny w porządku?', 'Риштування та драбини в порядку?'), { span: 3 }),
            F('yesno', T('Personlig verneutstyr brukes?', 'Personal protective equipment in use?', 'Persönliche Schutzausrüstung wird getragen?', '¿Se usa el equipo de protección individual?', 'Środki ochrony indywidualnej używane?', 'Засоби індивідуального захисту використовуються?'), { required: true, span: 3 }),
            F('yesno', T('Førstehjelpsutstyr tilgjengelig?', 'First aid equipment available?', 'Erste-Hilfe-Ausrüstung verfügbar?', '¿Equipo de primeros auxilios disponible?', 'Apteczka dostępna?', 'Аптечка доступна?'), { span: 3 }),
            F('yesno', T('Brannslukkere kontrollert og tilgjengelige?', 'Fire extinguishers checked and available?', 'Feuerlöscher geprüft und verfügbar?', '¿Extintores revisados y disponibles?', 'Gaśnice sprawdzone i dostępne?', 'Вогнегасники перевірені та доступні?'), { span: 3 }),
            F('yesno', T('Kjemikalier riktig merket og lagret?', 'Chemicals correctly labelled and stored?', 'Chemikalien korrekt gekennzeichnet und gelagert?', '¿Productos químicos bien etiquetados y almacenados?', 'Chemikalia właściwie oznakowane i przechowywane?', 'Хімікати правильно марковані та зберігаються?'), { span: 3 })
        ]},
        { title: L_DEVIATION, fields: [
            F('textarea', T('Funn og avvik', 'Findings and deviations', 'Feststellungen und Abweichungen', 'Hallazgos y desviaciones', 'Ustalenia i odchylenia', 'Виявлення та відхилення'), { span: 3 }),
            F('photos', L_PHOTOS, { span: 3 })
        ]},
        { title: L_SIGNSEC, fields: [
            F('signatures', L_SIGNATURES, { required: true, span: 3 })
        ]}
    ]
},

{
    id: 'befaring', icon: '🏗️', color: '#1565c0',
    name: T('Befaringsrapport', 'Site inspection report', 'Begehungsbericht', 'Informe de inspección', 'Raport z wizji lokalnej', 'Звіт про огляд'),
    desc: T('Dokumenter befaring med tilstand, tiltak og bilder', 'Document an inspection with condition, measures and photos', 'Begehung mit Zustand, Maßnahmen und Fotos dokumentieren', 'Documente una inspección con estado, medidas y fotos', 'Udokumentuj wizję lokalną ze stanem, działaniami i zdjęciami', 'Задокументуйте огляд зі станом, заходами та фото'),
    sections: [
        { title: L_GENINFO, fields: [
            F('text', L_ADDRESS, { required: true, span: 2 }),
            F('date', L_DATE, { required: true }),
            F('text', L_DONEBY, { required: true, span: 2 }),
            F('yesno', T('Kunde til stede?', 'Customer present?', 'Kunde anwesend?', '¿Cliente presente?', 'Klient obecny?', 'Клієнт присутній?'), {})
        ]},
        { title: T('Observasjoner', 'Observations', 'Beobachtungen', 'Observaciones', 'Obserwacje', 'Спостереження'), fields: [
            F('textarea', T('Beskrivelse av det som ble observert', 'Description of what was observed', 'Beschreibung der Beobachtungen', 'Descripción de lo observado', 'Opis obserwacji', 'Опис спостережень'), { required: true, span: 3 }),
            F('radio', T('Samlet tilstand', 'Overall condition', 'Gesamtzustand', 'Estado general', 'Stan ogólny', 'Загальний стан'), { required: true, span: 3, options: [
                T('God', 'Good', 'Gut', 'Bueno', 'Dobry', 'Добрий'),
                T('Middels', 'Fair', 'Mittel', 'Regular', 'Średni', 'Задовільний'),
                T('Dårlig', 'Poor', 'Schlecht', 'Malo', 'Zły', 'Поганий')
            ]}),
            F('textarea', T('Anbefalte tiltak', 'Recommended measures', 'Empfohlene Maßnahmen', 'Medidas recomendadas', 'Zalecane działania', 'Рекомендовані заходи'), { span: 3 }),
            F('photos', T('Bilder fra befaringen', 'Photos from the inspection', 'Fotos der Begehung', 'Fotos de la inspección', 'Zdjęcia z wizji lokalnej', 'Фото з огляду'), { span: 3 })
        ]},
        { title: L_SIGNSEC, fields: [
            F('signatures', L_SIGNATURES, { required: true, span: 3 })
        ]}
    ]
}
];

// Nytt unikt felt-/seksjons-id for felter brukeren legger til
function newId(prefix) {
    return (prefix || 'f') + '_' + Math.random().toString(36).slice(2, 9);
}

// Lag en dyp kopi av en mal som redigerbart skjema-definisjon
function templateToDef(tpl, defaultLang) {
    const copy = JSON.parse(JSON.stringify(tpl));
    return {
        templateId: copy.id || 'blank',
        title: copy.name || { '*': '' },
        subtitle: { '*': '' },
        logo: '',
        color: copy.color || '#f06c09',
        defaultLang: defaultLang || 'no',
        sections: (copy.sections || []).map(s => ({
            id: newId('s'),
            title: s.title,
            fields: (s.fields || []).map(f => Object.assign({}, f, { id: newId('f') }))
        }))
    };
}

function blankDef(defaultLang) {
    return {
        templateId: 'blank',
        title: { '*': '' },
        subtitle: { '*': '' },
        logo: '',
        color: '#f06c09',
        defaultLang: defaultLang || 'no',
        sections: [{
            id: newId('s'),
            title: { '*': '' },
            fields: [ { id: newId('f'), type: 'text', label: { '*': '' }, required: false, span: 1 } ]
        }]
    };
}

if (typeof module !== 'undefined') { module.exports = { TEMPLATES, templateToDef, blankDef, newId }; }

# SkjemaFri — Gratis skjemabygger

Helt gratis nettside for å lage profesjonelle skjemaer. Ingen konto, ingen server, ingen betaling — alt kjører i nettleseren.

## Slik fungerer det

1. **Velg mal** — 10 ferdige bransjemaler eller start blankt
2. **Tilpass innhold** — legg til/fjern felter med live forhåndsvisning
3. **Utseende** — tittel, undertittel, logo og farge
4. **Last ned** — én HTML-fil som kan sendes på e-post

Mottakeren åpner filen i nettleseren, fyller ut, og kan:
- **Laste ned PDF** av det utfylte skjemaet (jsPDF + html2canvas)
- **Lagre utfylt kopi** (HTML) og sende den tilbake
- **Bytte språk med flaggene** — alle spørsmål og valg er innbakt på 6 språk

## Språk

Norsk · English · Deutsch · Español · Polski · Українська

Eksempel: du sender skjemaet til en polsk kollega. Han fyller ut på polsk, lagrer utfylt kopi og sender tilbake. Du trykker på det norske flagget og leser alt på norsk. Avkrysninger, ja/nei og nedtrekksvalg oversettes fullt ut; fritekst beholder språket det ble skrevet på.

## Maler

| Mal | Innhold |
|---|---|
| 📷 Sluttdokumentasjon | Utført arbeid, kontrollspørsmål, bildeopplasting |
| 🔧 Montasjekontroll | Sjekkliste med ja/nei-punkter og avviksbilder |
| ⚠️ SJA — Sikker jobbanalyse | Farer, tiltak, verneutstyr |
| 🛒 Innkjøpsskjema | Bestiller, varer, prioritet, godkjenning |
| 📦 Bestillingsskjema | Kundeinfo, bestilling, levering |
| 🦺 HMS-registrering | Personell, HMS-kort, sikkerhetskurs |
| 🚨 Avviksmelding | Type, alvorlighet, tiltak, bilder |
| ⏱️ Timeliste | Timer per dag, overtid, attestering |
| 🔍 Vernerunde | Sjekkpunkter, funn, bilder |
| 🏗️ Befaringsrapport | Observasjoner, tilstand, tiltak, bilder |

## Felttyper

Tekst, e-post, telefon, dato, tall, langt svar, nedtrekksliste, ett valg (radio), flere valg (avkrysning), ja/nei, bildeopplasting, personliste (legg til flere personer), signaturer (flere rader med håndtegnet signatur), infotekst.

- **Personliste**: mottakeren klikker «+ Legg til person» og får så mange rader (navn + firma/rolle) som trengs. Brukes for deltakere i SJA og vernerunde.
- **Signaturer**: flere signaturrader med navn, dato og håndtegnet signatur (mus eller finger). Signaturene blir med i PDF-en og i lagrede utfylte kopier.

## Filstruktur

```
form-builder/
├── index.html        # Appen (landing + wizard)
├── skjema.html       # Lenke-viser: renderer et skjema fra URL-fragmentet
├── css/app.css       # Stiler for byggeren
└── js/
    ├── i18n.js       # UI-strenger og runtime-strenger på 6 språk + SVG-flagg
    ├── templates.js  # 10 maler, ferdig oversatt til 6 språk
    ├── exporter.js   # Genererer den frittstående HTML-filen (inkl. runtime) + lenkekoding
    └── wizard.js     # Wizard-logikken i byggeren
```

## Deling som lenke (best for mobil/iPhone)

I steg 4 kan skjemaet også deles som **lenke** («Kopier lenke til skjemaet»). Hele skjemadefinisjonen deflate-komprimeres inn i URL-fragmentet (`skjema.html#z=…`, typisk 2–4 kB), så ingen server eller database trengs. Mottakeren åpner lenken rett i Safari/Chrome på telefonen — ingen fil, ingen JavaScript-sperre som ved HTML-vedlegg på iPhone. Krever at siden er publisert på internett (f.eks. GitHub Pages) for at lenken skal virke for andre.

## Teknisk

- Eksportfilen er 100 % frittstående: skjemadefinisjon (alle 6 språk), utfylt tilstand og runtime er innbakt. Kun PDF-bibliotekene hentes fra CDN når man laster ned PDF.
- «Lagre utfylt» serialiserer svarene inn i en kopi av HTML-filen — den kan gjenåpnes, redigeres videre og oversettes.
- Bilder skaleres ned til maks 1400 px og lagres som JPEG-dataURL-er i filen.
- Utkast i byggeren autolagres i localStorage.
- Kjør lokalt: en hvilken som helst statisk server, f.eks. `npx serve form-builder`.

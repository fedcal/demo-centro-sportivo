# Tier Pricing & Features — Centro Polisportivo

## Base (€500–800 · ~100h dev)

Sito vetrina statico ottimizzato per SEO locale. Adatto a centri che vogliono presenza online professionale con dati strutturati corretti.

- Sito 5 pagine (Home, Attività, Abbonamenti, Staff, Prenota)
- Form contatti/tour prenotazione con GDPR Art.6 (no backend — email via Formspree o simile)
- JSON-LD `SportsActivityLocation` con sport array, orari, amenity
- Design tokens brandizzati (colori, font display)
- SSR + prerender tutte le route (Lighthouse SEO ≥90)
- Mobile-first responsive
- Favicon, Open Graph, sitemap.xml auto
- Deploy Vercel EU (fra1) con custom domain cliente

## Intermedio (€1.500–2.200 · ~280h dev)

Sito con gestione contenuti autonoma, prenotazioni attività funzionali e integrazione pagamenti.

Tutto il Base, più:

- CMS headless (Sanity.io o Directus self-hosted) per aggiornamento attività/news/staff
- Sistema prenotazione campi con calendario real-time (Supabase o Firebase)
- Prenotazione classi con limite capienza e lista d'attesa
- Pagamento abbonamenti online (Stripe Checkout, ricorrente)
- Area soci protetta (JWT): accesso prenotazioni, storico ingressi
- Invio email automatico conferma prenotazione + reminder 24h (Resend)
- Dashboard admin: visualizzazione prenotazioni, export CSV
- Google Analytics 4 + Google Search Console setup
- Performance: lazy loading immagini, WebP auto-conversion

## Avanzato (€4.000–6.000 · ~520h dev)

Piattaforma completa con automazioni AI, app companion e analytics avanzati.

Tutto l'Intermedio, più:

- **Prenotazioni online real-time**: socket-based con aggiornamento disponibilità in <1s
- **App companion mobile**: PWA installabile (iOS/Android) con push notification allenamenti e scadenze abbonamento
- **Schede allenamento PDF personalizzate**: generazione automatica da template (PDFLib) con progressioni settimanali
- **Integrazione wearable**: import dati da Apple Health / Garmin Connect / Fitbit via OAuth per storico attività socio
- **AI workout recommender (Ollama on-prem)**: suggerimenti attività personalizzate basati su cronologia, obiettivi dichiarati e slot liberi
- **Gamification badge**: sistema punti e traguardi (primo mese, 50 ingressi, combo multidisciplina) con leaderboard opt-in
- **SMS broadcast**: invio massivo promozionale (Twilio/Vonage) segmentato per tipo abbonamento e attività preferita
- **Analytics utilizzo strutture**: heatmap orari affluenza per ottimizzazione staffing e apertura campi
- **QR check-in biometrico**: totem self-service con QR code o NFC da tessera socio
- **Video lezioni on-demand**: streaming HLS (Bunny CDN) per lezioni yoga/pilates registrate con accesso abbonati
- **Family wallet digitale**: budget condiviso tra componenti con tetto mensile e notifica superamento soglia
- **SSO enterprise**: autenticazione federata per palestre convenzionate con aziende/enti pubblici

### Note implementazione Avanzato

- AI Ollama: `llama3.1:8b` installato su VPS dedicato cliente (costo zero per inference, no API key esterne)
- Vision tools (analisi posturale da foto): condizionati a installazione `llava:7b` su VPS (RAM ≥16GB GPU)
- Integrazione wearable: richiede account sviluppatore Apple/Garmin/Fitbit (nessun costo per volumi PMI)
- SMS broadcast: costo variabile ~€0.06/SMS via Vonage, stimato €50-200/mese per 1.500 soci

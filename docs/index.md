---
layout: home

hero:
  name: "Polisport Center"
  text: "Demo Angular 21 SSR"
  tagline: "Template per centro polisportivo italiano — fitness, piscina, sport di squadra. Dati mock realistici Bologna 2026."
  actions:
    - theme: brand
      text: Demo live
      link: https://centro-sportivo.demo.federicocalo.dev
    - theme: alt
      text: Source code
      link: https://github.com/fedcal/demo-centro-sportivo

features:
  - icon: 🅰️
    title: Angular 21 SSR
    details: "Server-Side Rendering nativo con `outputMode: server` e prerender route statiche per SEO ottimale."
  - icon: 📊
    title: Mock data realistici
    details: "6 JSON Italia 2026 (info, attività, abbonamenti, staff, orari, faq) curati per il verticale Centro Sportivo."
  - icon: 🚀
    title: Deploy automatico
    details: "Vercel per il sito demo (SSR runtime) + GitHub Pages per la documentazione (VitePress)."
  - icon: 🔍
    title: SEO ready
    details: "JSON-LD SportsActivityLocation con sport/amenityFeature/openingHours, meta tag dinamici, Open Graph."
  - icon: ⚡
    title: Performance
    details: "Lighthouse target ≥90 SEO + ≥85 Performance + ≥95 Best Practices."
  - icon: 🎨
    title: Customizable
    details: "Design tokens CSS (verde campo + blu acqua + giallo energia), font Bebas Neue display, light theme."
---

## Introduzione

Questo repository contiene il template **Angular 21 SSR** per un sito web professionale per **Centro Polisportivo** in Italia.

Sviluppato come parte dell'ecosistema demo `federicocalo.dev/demo/`, il progetto è open-source (MIT) e può essere usato come base per:

- Showcase tecnico per vendita servizi web Federico Calò
- Punto di partenza per developer/agency che customizzano per cliente PMI italiana
- Riferimento didattico per pattern Angular 21 SSR + Signals + ReactiveForms GDPR

## Funzionalità testabili

Aprendo la demo live puoi esplorare:

| Pagina | Path | Cosa testare |
|---|---|---|
| Home | `/` | Hero + KPI bar + filtro attività featured + CTA |
| Attività | `/attivita` | Grid 8 attività + **filtro categoria via Signal** (Indoor/Outdoor/Acqua/Wellness) |
| Abbonamenti | `/abbonamenti` | 5 pricing card con badge "Più scelto", sconti annuali, note legali |
| Staff | `/staff` | 8 profili con certificazioni, specializzazioni, bio |
| Prenota tour | `/prenota` | **Reactive Form GDPR**: FormArray multi-checkbox attività, validazione in tempo reale, thank-you state |

Il **filtro attività** in `/attivita` è il pezzo tecnico più interessante: usa `signal()` + `computed()` + `toSignal()` con `changeDetection: OnPush` — zero chiamate HTTP extra al cambio filtro.

Il **form prenotazione** in `/prenota` mostra: `FormArray` per checkbox multipli, validazione `Validators.requiredTrue` per GDPR Art.6, `markAllAsTouched()` on submit, `minDate` dinamico per evitare date passate.

## Stack

| Layer | Scelta |
|---|---|
| Framework | Angular 21.2.x SSR standalone |
| Build | `outputMode: server` + prerender 5 route |
| Node | 22 LTS |
| Style | CSS scoped + design tokens custom properties |
| State | Signals + `toSignal()` + `computed()` |
| Mock data | 6 JSON statici `src/assets/mock/` |
| Routing | Standalone lazy-loaded routes |
| Forms | Reactive Forms + FormArray |
| Schema | JSON-LD `SportsActivityLocation` |
| Hosting demo | Vercel (`fra1` EU) |
| Hosting docs | GitHub Pages (VitePress) |

## Quick start

```bash
git clone https://github.com/fedcal/demo-centro-sportivo.git
cd demo-centro-sportivo
npm install
npm start
# → http://localhost:4200
```

Per build SSR locale:
```bash
npm run build
npm run serve:ssr:centro-sportivo
# → http://localhost:4000
```

## Perché questo template

Il mercato italiano delle PMI per **Centro Sportivo** ha caratteristiche specifiche:

- **Pain comuni**: prenotazioni telefoniche, sito obsoleto/assente, no SEO locale, lock-in SaaS verticali costosi
- **Differenziatori**: sito proprio (no commission OTA), AI on-prem (Ollama), performance Lighthouse 90+
- **Pricing tier Federico**: Base €500-800 (100h), Intermedio €1.500-2.200 (280h), Avanzato €4.000-6.000 (520h)

Vedi [Tier & Features](/tier-features) per dettaglio feature per fascia di investimento.

## Riferimenti

- [federicocalo.dev](https://federicocalo.dev) — Portfolio principale
- [federicocalo.dev/demo](https://federicocalo.dev/demo) — Hub demos completo
- [GitHub repo](https://github.com/fedcal/demo-centro-sportivo)

// Tipi TypeScript per i dati mock del Centro Sportivo Polisport Center

export type Categoria = 'Indoor' | 'Outdoor' | 'Acqua' | 'Wellness';

export interface Attivita {
  id: string;
  nome: string;
  categoria: Categoria;
  descrizione: string;
  numSale: number;
  dettaglio: string;
  livelli: string[];
  capienza: number;
  prenota: boolean;
  orizontePrenotazioneGiorni?: number;
  iconaEmoji: string;
  featured: boolean;
}

export interface AttivitaData {
  attivita: Attivita[];
}

export interface Abbonamento {
  id: string;
  nome: string;
  sottotitolo: string;
  descrizione: string;
  prezzoMensile?: number;
  prezzoAnnuale?: number;
  scontoAnnuale?: number;
  prezzoGiornaliero?: number;
  prezzoCarnet10?: number;
  tipoPrezzo: string;
  highlight: boolean;
  features: string[];
}

export interface AbbonamentiData {
  abbonamenti: Abbonamento[];
}

export interface MembroStaff {
  id: number;
  nome: string;
  ruolo: string;
  bio: string;
  certificazioni: string[];
  anniEsperienza: number;
  specializzazioni: string[];
}

export interface StaffData {
  staff: MembroStaff[];
}

export interface SchedaOraria {
  giorno: string;
  orario: string;
  note: string;
}

export interface OrarioAttivita {
  attivitaId: string;
  nome: string;
  schedaOraria: SchedaOraria[];
}

export interface OrarioGenerale {
  lunedi: string;
  martedi: string;
  mercoledi: string;
  giovedi: string;
  venerdi: string;
  sabato: string;
  domenica: string;
  festivita: string;
}

export interface OrariData {
  orariGenerali: OrarioGenerale;
  orariPerAttivita: OrarioAttivita[];
}

export interface FaqItem {
  domanda: string;
  risposta: string;
}

export interface FaqData {
  faq: FaqItem[];
}

export interface Indirizzo {
  via: string;
  citta: string;
  zona: string;
  provincia: string;
  cap: string;
  regione: string;
  paese: string;
  lat: number;
  lng: number;
}

export interface Contatti {
  telefono: string;
  email: string;
  emailPrenotazioni: string;
  social: {
    instagram?: string;
    facebook?: string;
  };
}

export interface OrariApertura {
  lunerdiVenerdi: string;
  sabato: string;
  domenica: string;
  festivita: string;
}

export interface ServiziInfo {
  parcheggio: boolean;
  postiParcheggio: number;
  parcheggioGratuito: boolean;
  accessibileDisabili: boolean;
  docce: boolean;
  spogliatoi: string;
  kidsZone: boolean;
  barInterno: boolean;
  wifiGratuito: boolean;
  armadietti: boolean;
  armadiettoCosto: string;
}

export interface MetaSeo {
  title: string;
  description: string;
  keywords: string[];
}

export interface InfoData {
  ragioneSociale: string;
  nomeCommerciale: string;
  tagline: string;
  fondazione: number;
  indirizzo: Indirizzo;
  contatti: Contatti;
  partitaIva: string;
  codiceFiscale: string;
  affiliazioni: string[];
  orariApertura: OrariApertura;
  servizi: ServiziInfo;
  metaSeo: MetaSeo;
}

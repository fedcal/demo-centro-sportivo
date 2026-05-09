import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf, RouterLink],
  template: `
    <section class="hero">
      <div class="demo-container">
        <p class="hero-eyebrow">Bologna Est · Dal 1998</p>
        <h1>Tutto lo sport che cerchi in un unico centro</h1>
        <p class="hero-tagline">Fitness, piscina, calcio, tennis, padel, yoga e molto altro. 1.500 soci ci scelgono ogni giorno.</p>
        <div class="hero-actions">
          <a routerLink="/prenota" class="btn btn-primary">Tour gratuito</a>
          <a routerLink="/attivita" class="btn btn-secondary">Scopri le attività</a>
        </div>
      </div>
    </section>

    <section class="kpi-bar">
      <div class="demo-container">
        <ul class="kpi-list" aria-label="Numeri chiave">
          <li class="kpi-item">
            <span class="kpi-value">1.500</span>
            <span class="kpi-label">Soci attivi</span>
          </li>
          <li class="kpi-item">
            <span class="kpi-value">8</span>
            <span class="kpi-label">Attività sportive</span>
          </li>
          <li class="kpi-item">
            <span class="kpi-value">8</span>
            <span class="kpi-label">Staff certificati</span>
          </li>
          <li class="kpi-item">
            <span class="kpi-value">26</span>
            <span class="kpi-label">Anni di storia</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="features">
      <div class="demo-container">
        <h2>Perché scegliere Polisport Center</h2>
        <ul class="feature-grid">
          <li>
            <span class="feature-icon" aria-hidden="true">🏅</span>
            <h3>Multidisciplina</h3>
            <p>8 sport diversi sotto lo stesso tetto: dalla palestra alla piscina, dal padel al basket.</p>
          </li>
          <li>
            <span class="feature-icon" aria-hidden="true">⚙️</span>
            <h3>Attrezzature top</h3>
            <p>80 macchine Technogym, 30 bici spinning, campi in superficie certificata FIT/FIN/FIP.</p>
          </li>
          <li>
            <span class="feature-icon" aria-hidden="true">🏊</span>
            <h3>Piscina riscaldata 28°C</h3>
            <p>25 m semi-olimpionica aperta tutto l'anno. Nuoto libero, corsi e agonismo in corsie separate.</p>
          </li>
          <li>
            <span class="feature-icon" aria-hidden="true">🅿️</span>
            <h3>Parcheggio 60 posti</h3>
            <p>Parcheggio privato gratuito riservato ai soci con colonnine di ricarica elettrica.</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="featured-activities" *ngIf="featuredAttivita$ | async as attivita">
      <div class="demo-container">
        <div class="section-header">
          <h2>Attività in evidenza</h2>
          <a routerLink="/attivita" class="link-more">Tutte le attività →</a>
        </div>
        <ul class="activity-grid">
          <li *ngFor="let a of attivita" class="activity-card">
            <span class="activity-card__emoji" aria-hidden="true">{{ a.iconaEmoji }}</span>
            <div class="activity-card__body">
              <span class="activity-card__cat">{{ a.categoria }}</span>
              <h3>{{ a.nome }}</h3>
              <p class="activity-card__detail">{{ a.dettaglio }}</p>
              <p class="activity-card__livelli">
                <span *ngFor="let l of a.livelli" class="badge">{{ l }}</span>
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="cta-band">
      <div class="demo-container">
        <h2>Inizia con un tour gratuito</h2>
        <p>Vieni a visitare il centro senza impegno: ti mostriamo tutte le strutture e ti aiutiamo a scegliere il piano più adatto.</p>
        <div class="hero-actions">
          <a routerLink="/prenota" class="btn btn-primary">Prenota il tour</a>
          <a routerLink="/abbonamenti" class="btn btn-secondary">Vedi i prezzi</a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero {
        padding: 5rem 1rem;
        text-align: center;
        background: linear-gradient(180deg, var(--color-hero-bg-start) 0%, var(--color-hero-bg-end) 100%);
        border-bottom: 1px solid var(--color-border);
      }
      .hero-eyebrow {
        font-size: 0.85rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-accent);
        margin: 0 0 0.75rem;
      }
      .hero h1 {
        font-size: clamp(2rem, 5vw, 3.5rem);
        margin: 0 0 1rem;
        color: var(--color-fg-default);
        line-height: 1.15;
      }
      .hero-tagline {
        font-size: 1.15rem;
        color: var(--color-fg-muted);
        margin: 0 0 2.5rem;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }
      .hero-actions {
        display: flex;
        gap: 0.75rem;
        justify-content: center;
        flex-wrap: wrap;
      }
      .btn {
        display: inline-block;
        padding: 0.75rem 1.75rem;
        border-radius: var(--radius-md);
        text-decoration: none;
        font-weight: 600;
        font-size: 0.95rem;
        transition: all 0.15s ease;
      }
      .btn-primary {
        background: var(--color-accent);
        color: #ffffff;
      }
      .btn-primary:hover {
        background: var(--color-accent-dark);
        text-decoration: none;
        color: #ffffff;
      }
      .btn-secondary {
        background: #ffffff;
        color: var(--color-fg-default);
        border: 1px solid var(--color-border);
      }
      .btn-secondary:hover {
        background: var(--color-bg-subtle);
        text-decoration: none;
      }
      .kpi-bar {
        background: var(--color-accent);
        padding: 2rem 1rem;
      }
      .kpi-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 1rem;
        text-align: center;
      }
      .kpi-item {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .kpi-value {
        font-family: var(--font-display);
        font-size: 2.5rem;
        color: #ffffff;
        line-height: 1;
        letter-spacing: 0.02em;
      }
      .kpi-label {
        font-size: 0.85rem;
        color: rgba(255, 255, 255, 0.8);
        font-weight: 500;
      }
      .features {
        padding: 4.5rem 1rem;
      }
      .features h2 {
        text-align: center;
        margin: 0 0 2.5rem;
        font-size: clamp(1.5rem, 3vw, 2rem);
      }
      .feature-grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 2rem;
      }
      .feature-grid li {
        text-align: center;
        padding: 1.5rem;
        background: var(--color-bg-subtle);
        border-radius: var(--radius-lg);
      }
      .feature-icon {
        font-size: 2.5rem;
        display: block;
        margin-bottom: 0.75rem;
      }
      .feature-grid h3 {
        margin: 0 0 0.5rem;
        font-size: 1.1rem;
      }
      .feature-grid p {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.9rem;
        line-height: 1.6;
      }
      .featured-activities {
        padding: 4.5rem 1rem;
        background: var(--color-bg-subtle);
        border-top: 1px solid var(--color-border);
        border-bottom: 1px solid var(--color-border);
      }
      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      .section-header h2 {
        margin: 0;
        font-size: clamp(1.5rem, 3vw, 2rem);
      }
      .link-more {
        color: var(--color-accent);
        text-decoration: none;
        font-weight: 600;
        font-size: 0.95rem;
      }
      .link-more:hover {
        text-decoration: underline;
      }
      .activity-grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.25rem;
      }
      .activity-card {
        background: #ffffff;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        padding: 1.5rem;
        display: flex;
        gap: 1rem;
        align-items: flex-start;
      }
      .activity-card__emoji {
        font-size: 2.2rem;
        flex-shrink: 0;
        margin-top: 0.1rem;
      }
      .activity-card__body {
        flex: 1;
      }
      .activity-card__cat {
        display: inline-block;
        font-size: 0.7rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        background: var(--color-bg-subtle);
        color: var(--color-fg-muted);
        padding: 0.15rem 0.5rem;
        border-radius: 9999px;
        margin-bottom: 0.4rem;
      }
      .activity-card h3 {
        margin: 0 0 0.25rem;
        font-size: 1.1rem;
      }
      .activity-card__detail {
        margin: 0 0 0.5rem;
        color: var(--color-fg-muted);
        font-size: 0.85rem;
      }
      .activity-card__livelli {
        display: flex;
        gap: 0.3rem;
        flex-wrap: wrap;
        margin: 0;
      }
      .badge {
        font-size: 0.7rem;
        padding: 0.15rem 0.45rem;
        border-radius: 9999px;
        background: #dcfce7;
        color: var(--color-success);
        font-weight: 600;
      }
      .cta-band {
        padding: 5rem 1rem;
        background: var(--color-fg-default);
        color: #ffffff;
        text-align: center;
      }
      .cta-band h2 {
        margin: 0 0 0.75rem;
        color: #ffffff;
        font-size: clamp(1.5rem, 3vw, 2rem);
      }
      .cta-band p {
        color: rgba(255, 255, 255, 0.8);
        margin: 0 0 2.5rem;
        max-width: 560px;
        margin-left: auto;
        margin-right: auto;
      }
      .cta-band .btn-secondary {
        background: transparent;
        color: #ffffff;
        border-color: rgba(255, 255, 255, 0.35);
      }
      .cta-band .btn-secondary:hover {
        background: rgba(255, 255, 255, 0.1);
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private readonly mockData = inject(MockDataService);

  readonly featuredAttivita$ = this.mockData.attivita$.pipe(
    map((data) => data.attivita.filter((a) => a.featured).slice(0, 3))
  );
}

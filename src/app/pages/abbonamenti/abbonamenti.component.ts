import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgFor, NgIf, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-abbonamenti',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf, NgClass, RouterLink],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>Abbonamenti e prezzi</h1>
        <p>5 piani flessibili per ogni esigenza — dal pass giornaliero all'abbonamento famiglia.</p>
      </div>
    </section>

    <article class="demo-container content" *ngIf="abbonamenti$ | async as data">
      <ul class="piani-grid">
        <li *ngFor="let piano of data.abbonamenti" class="piano-card" [class.piano-card--highlight]="piano.highlight">
          <div class="piano-card__badge" *ngIf="piano.highlight">Più scelto</div>
          <div class="piano-card__header">
            <h2>{{ piano.nome }}</h2>
            <p class="piano-sottotitolo">{{ piano.sottotitolo }}</p>
          </div>

          <div class="piano-card__price" *ngIf="piano.prezzoMensile">
            <span class="price-main">{{ piano.prezzoMensile | currency: 'EUR': 'symbol': '1.0-0' }}</span>
            <span class="price-period">/mese</span>
          </div>
          <div class="piano-card__price" *ngIf="!piano.prezzoMensile && piano.prezzoGiornaliero">
            <span class="price-main">{{ piano.prezzoGiornaliero | currency: 'EUR': 'symbol': '1.0-0' }}</span>
            <span class="price-period">/giorno</span>
          </div>

          <div class="piano-annuale" *ngIf="piano.prezzoAnnuale">
            <span class="piano-annuale__text">Annuale: {{ piano.prezzoAnnuale | currency: 'EUR': 'symbol': '1.0-0' }}</span>
            <span class="piano-annuale__sconto" *ngIf="piano.scontoAnnuale">-{{ piano.scontoAnnuale }}%</span>
          </div>
          <div class="piano-annuale" *ngIf="piano.prezzoCarnet10">
            <span class="piano-annuale__text">Carnet 10 ingressi: {{ piano.prezzoCarnet10 | currency: 'EUR': 'symbol': '1.0-0' }}</span>
          </div>

          <p class="piano-tipo">{{ piano.tipoPrezzo }}</p>
          <p class="piano-desc">{{ piano.descrizione }}</p>

          <ul class="piano-features">
            <li *ngFor="let f of piano.features" class="piano-feature">
              <span class="check-icon" aria-hidden="true">✓</span>
              {{ f }}
            </li>
          </ul>

          <a routerLink="/prenota" class="btn" [class.btn-primary]="piano.highlight" [class.btn-secondary]="!piano.highlight">
            Inizia con un tour gratuito
          </a>
        </li>
      </ul>

      <div class="note-legali">
        <p>Prezzi IVA inclusa. Abbonamenti mensili rinnovabili mese per mese. L'abbonamento annuale prevede un vincolo minimo di 3 mesi. Prima attivazione: è richiesto certificato medico non agonistico. Per info personalizzate contatta la reception.</p>
      </div>
    </article>
  `,
  styles: [
    `
      .page-header {
        padding: 4rem 1rem 3rem;
        background: var(--color-bg-subtle);
        text-align: center;
        border-bottom: 1px solid var(--color-border);
      }
      .page-header h1 {
        margin: 0 0 0.5rem;
        font-size: clamp(1.75rem, 4vw, 2.5rem);
      }
      .page-header p {
        color: var(--color-fg-muted);
        margin: 0;
      }
      .content {
        padding: 3rem 1rem 4rem;
      }
      .piani-grid {
        list-style: none;
        margin: 0 0 2rem;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
        gap: 1.5rem;
        align-items: start;
      }
      .piano-card {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: 1.75rem;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        position: relative;
      }
      .piano-card--highlight {
        border-color: var(--color-accent);
        border-width: 2px;
        box-shadow: 0 4px 24px rgba(22, 163, 74, 0.12);
      }
      .piano-card__badge {
        position: absolute;
        top: -0.75rem;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-accent);
        color: #ffffff;
        font-size: 0.75rem;
        font-weight: 700;
        padding: 0.2rem 0.75rem;
        border-radius: 9999px;
        white-space: nowrap;
      }
      .piano-card__header {
        padding-top: 0.25rem;
      }
      .piano-card__header h2 {
        margin: 0 0 0.25rem;
        font-size: 1.4rem;
      }
      .piano-sottotitolo {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.9rem;
      }
      .piano-card__price {
        display: flex;
        align-items: baseline;
        gap: 0.25rem;
      }
      .price-main {
        font-family: var(--font-display);
        font-size: 2.5rem;
        color: var(--color-accent);
        line-height: 1;
        letter-spacing: 0.01em;
      }
      .price-period {
        color: var(--color-fg-muted);
        font-size: 0.95rem;
      }
      .piano-annuale {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
      .piano-annuale__text {
        font-size: 0.85rem;
        color: var(--color-fg-muted);
      }
      .piano-annuale__sconto {
        background: #dcfce7;
        color: var(--color-success);
        font-size: 0.75rem;
        font-weight: 700;
        padding: 0.1rem 0.4rem;
        border-radius: 9999px;
      }
      .piano-tipo {
        font-size: 0.75rem;
        color: var(--color-fg-muted);
        text-transform: uppercase;
        letter-spacing: 0.06em;
        font-weight: 600;
        margin: 0;
      }
      .piano-desc {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.9rem;
        line-height: 1.6;
        padding-bottom: 0.25rem;
        border-bottom: 1px solid var(--color-border);
      }
      .piano-features {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        flex: 1;
      }
      .piano-feature {
        display: flex;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--color-fg-default);
        align-items: flex-start;
      }
      .check-icon {
        color: var(--color-success);
        font-weight: 700;
        flex-shrink: 0;
        font-size: 0.85rem;
        margin-top: 0.05rem;
      }
      .btn {
        display: block;
        text-align: center;
        padding: 0.75rem 1rem;
        border-radius: var(--radius-md);
        text-decoration: none;
        font-weight: 600;
        font-size: 0.9rem;
        transition: all 0.15s ease;
        margin-top: 0.5rem;
      }
      .btn-primary {
        background: var(--color-accent);
        color: #ffffff;
      }
      .btn-primary:hover {
        background: var(--color-accent-dark);
        color: #ffffff;
        text-decoration: none;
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
      .note-legali {
        background: var(--color-bg-subtle);
        border-radius: var(--radius-md);
        padding: 1.25rem 1.5rem;
      }
      .note-legali p {
        margin: 0;
        font-size: 0.8rem;
        color: var(--color-fg-muted);
        line-height: 1.6;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AbbonamentiComponent {
  private readonly mockData = inject(MockDataService);
  readonly abbonamenti$ = this.mockData.abbonamenti$;
}

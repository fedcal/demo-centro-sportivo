import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

import { MockDataService } from '../../data/mock-data.service';
import type { Categoria } from '../../data/types';

type FiltroCategoria = Categoria | 'Tutte';

@Component({
  selector: 'app-attivita',
  standalone: true,
  imports: [NgFor, NgIf, NgClass],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>Le nostre attività</h1>
        <p>8 discipline sportive per ogni età e livello. Scegli quella che fa per te.</p>
      </div>
    </section>

    <div class="demo-container content">
      <div class="filter-bar" role="group" aria-label="Filtra per categoria">
        <button
          *ngFor="let f of filtri"
          type="button"
          class="filter-btn"
          [class.is-active]="filtroAttivo() === f"
          (click)="setFiltro(f)"
        >
          {{ labelFiltro(f) }}
        </button>
      </div>

      <ul class="activities-grid" *ngIf="attivitaFiltrate().length > 0; else nessuna">
        <li *ngFor="let a of attivitaFiltrate()" class="activity-card">
          <div class="activity-card__header">
            <span class="activity-card__emoji" aria-hidden="true">{{ a.iconaEmoji }}</span>
            <span class="activity-card__cat" [ngClass]="'cat--' + a.categoria.toLowerCase()">{{ a.categoria }}</span>
          </div>
          <h2 class="activity-card__title">{{ a.nome }}</h2>
          <p class="activity-card__detail">{{ a.dettaglio }}</p>
          <p class="activity-card__desc">{{ a.descrizione }}</p>
          <div class="activity-card__meta">
            <div class="meta-group">
              <span class="meta-label">Livelli</span>
              <span class="meta-value">{{ a.livelli.join(', ') }}</span>
            </div>
            <div class="meta-group">
              <span class="meta-label">Capienza max</span>
              <span class="meta-value">{{ a.capienza }} persone</span>
            </div>
            <div class="meta-group" *ngIf="a.prenota">
              <span class="meta-label">Prenotazione</span>
              <span class="meta-value">Entro {{ a.orizontePrenotazioneGiorni }} giorni</span>
            </div>
            <div class="meta-group" *ngIf="!a.prenota">
              <span class="meta-label">Prenotazione</span>
              <span class="meta-value meta-free">Accesso libero</span>
            </div>
          </div>
        </li>
      </ul>

      <ng-template #nessuna>
        <p class="empty-state">Nessuna attività per questa categoria.</p>
      </ng-template>
    </div>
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
        padding: 2.5rem 1rem 4rem;
      }
      .filter-bar {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin-bottom: 2rem;
      }
      .filter-btn {
        padding: 0.45rem 1rem;
        border-radius: 9999px;
        border: 1px solid var(--color-border);
        background: #ffffff;
        color: var(--color-fg-muted);
        font-size: 0.9rem;
        cursor: pointer;
        transition: all 0.15s ease;
        font-family: inherit;
      }
      .filter-btn:hover {
        border-color: var(--color-accent);
        color: var(--color-accent);
      }
      .filter-btn.is-active {
        background: var(--color-accent);
        border-color: var(--color-accent);
        color: #ffffff;
        font-weight: 600;
      }
      .activities-grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 1.5rem;
      }
      .activity-card {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: 1.5rem;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .activity-card__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.25rem;
      }
      .activity-card__emoji {
        font-size: 2rem;
      }
      .activity-card__cat {
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.07em;
        padding: 0.2rem 0.6rem;
        border-radius: 9999px;
      }
      .cat--indoor {
        background: #dbeafe;
        color: #1d4ed8;
      }
      .cat--outdoor {
        background: #dcfce7;
        color: var(--color-success);
      }
      .cat--acqua {
        background: #e0f2fe;
        color: #0369a1;
      }
      .cat--wellness {
        background: #fef9c3;
        color: #854d0e;
      }
      .activity-card__title {
        margin: 0;
        font-size: 1.15rem;
      }
      .activity-card__detail {
        margin: 0;
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--color-accent);
      }
      .activity-card__desc {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.9rem;
        line-height: 1.6;
        flex: 1;
      }
      .activity-card__meta {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 0.75rem;
        padding-top: 0.75rem;
        border-top: 1px solid var(--color-border);
        margin-top: 0.25rem;
      }
      .meta-group {
        display: flex;
        flex-direction: column;
        gap: 0.1rem;
      }
      .meta-label {
        font-size: 0.7rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--color-fg-muted);
      }
      .meta-value {
        font-size: 0.85rem;
        color: var(--color-fg-default);
      }
      .meta-free {
        color: var(--color-success);
        font-weight: 600;
      }
      .empty-state {
        text-align: center;
        color: var(--color-fg-muted);
        padding: 3rem;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AttivitaComponent {
  private readonly mockData = inject(MockDataService);

  readonly filtri: FiltroCategoria[] = ['Tutte', 'Indoor', 'Outdoor', 'Acqua', 'Wellness'];
  readonly filtroAttivo = signal<FiltroCategoria>('Tutte');

  private readonly allAttivita = toSignal(
    this.mockData.attivita$.pipe(),
    { initialValue: null }
  );

  readonly attivitaFiltrate = computed(() => {
    const data = this.allAttivita();
    if (!data) { return []; }
    const filtro = this.filtroAttivo();
    if (filtro === 'Tutte') { return data.attivita; }
    return data.attivita.filter((a) => a.categoria === filtro);
  });

  setFiltro(f: FiltroCategoria): void {
    this.filtroAttivo.set(f);
  }

  labelFiltro(f: FiltroCategoria): string {
    const labels: Record<FiltroCategoria, string> = {
      'Tutte': 'Tutte (8)',
      'Indoor': 'Indoor',
      'Outdoor': 'Outdoor',
      'Acqua': 'Acqua',
      'Wellness': 'Wellness'
    };
    return labels[f];
  }
}

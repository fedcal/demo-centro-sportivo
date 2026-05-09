import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>Il nostro staff</h1>
        <p>8 professionisti certificati, oltre 100 anni di esperienza combinata in sport e wellness.</p>
      </div>
    </section>

    <article class="demo-container content" *ngIf="staff$ | async as data">
      <ul class="staff-grid">
        <li *ngFor="let membro of data.staff" class="staff-card">
          <div class="staff-card__avatar" aria-hidden="true">
            <span class="avatar-initial">{{ membro.nome.charAt(0) }}</span>
          </div>
          <div class="staff-card__body">
            <h2 class="staff-card__nome">{{ membro.nome }}</h2>
            <p class="staff-card__ruolo">{{ membro.ruolo }}</p>
            <p class="staff-card__exp">{{ membro.anniEsperienza }} anni di esperienza</p>
            <p class="staff-card__bio">{{ membro.bio }}</p>

            <div class="staff-card__section">
              <h3>Certificazioni</h3>
              <ul class="cert-list">
                <li *ngFor="let c of membro.certificazioni">{{ c }}</li>
              </ul>
            </div>

            <div class="staff-card__section">
              <h3>Specializzazioni</h3>
              <div class="tags">
                <span *ngFor="let s of membro.specializzazioni" class="tag">{{ s }}</span>
              </div>
            </div>
          </div>
        </li>
      </ul>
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
      .staff-grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 1.75rem;
      }
      .staff-card {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: 1.75rem;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }
      .staff-card__avatar {
        width: 72px;
        height: 72px;
        border-radius: 50%;
        background: var(--color-accent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .avatar-initial {
        color: #ffffff;
        font-family: var(--font-display);
        font-size: 2rem;
        font-weight: 700;
        line-height: 1;
      }
      .staff-card__body {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .staff-card__nome {
        margin: 0;
        font-size: 1.2rem;
      }
      .staff-card__ruolo {
        margin: 0;
        color: var(--color-accent);
        font-weight: 600;
        font-size: 0.9rem;
      }
      .staff-card__exp {
        margin: 0;
        font-size: 0.8rem;
        color: var(--color-fg-muted);
        font-weight: 600;
      }
      .staff-card__bio {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.875rem;
        line-height: 1.65;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid var(--color-border);
      }
      .staff-card__section {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
      }
      .staff-card__section h3 {
        margin: 0;
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.07em;
        color: var(--color-fg-muted);
      }
      .cert-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .cert-list li {
        font-size: 0.85rem;
        color: var(--color-fg-default);
        padding-left: 1rem;
        position: relative;
      }
      .cert-list li::before {
        content: '•';
        position: absolute;
        left: 0;
        color: var(--color-accent);
      }
      .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.35rem;
      }
      .tag {
        font-size: 0.75rem;
        padding: 0.2rem 0.6rem;
        border-radius: 9999px;
        background: var(--color-bg-subtle);
        color: var(--color-fg-muted);
        border: 1px solid var(--color-border);
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StaffComponent {
  private readonly mockData = inject(MockDataService);
  readonly staff$ = this.mockData.staff$;
}

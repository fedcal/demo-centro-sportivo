import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="site-header__inner">
        <a routerLink="/" class="brand" aria-label="Home Polisport Center">
          <span class="brand__icon" aria-hidden="true">🏋️</span>
          <span class="brand__text">Polisport Center</span>
        </a>
        <nav class="site-nav" aria-label="Navigazione principale">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
          <a routerLink="/attivita" routerLinkActive="is-active">Attività</a>
          <a routerLink="/abbonamenti" routerLinkActive="is-active">Abbonamenti</a>
          <a routerLink="/staff" routerLinkActive="is-active">Staff</a>
          <a routerLink="/prenota" routerLinkActive="is-active" class="cta">Prenota tour</a>
        </nav>
      </div>
    </header>
  `,
  styles: [
    `
      .site-header {
        position: sticky;
        top: 0;
        z-index: 100;
        background: var(--color-bg-default);
        border-bottom: 1px solid var(--color-border);
        backdrop-filter: blur(8px);
      }
      .site-header__inner {
        max-width: 1080px;
        margin: 0 auto;
        padding: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        text-decoration: none;
        color: var(--color-fg-default);
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.2rem;
        letter-spacing: 0.03em;
      }
      .brand:hover {
        text-decoration: none;
        color: var(--color-accent);
      }
      .brand__icon {
        font-size: 1.5rem;
      }
      .site-nav {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        align-items: center;
      }
      .site-nav a {
        color: var(--color-fg-muted);
        text-decoration: none;
        font-size: 0.95rem;
        padding: 0.4rem 0.7rem;
        border-radius: var(--radius-sm);
        transition: color 0.15s ease, background 0.15s ease;
      }
      .site-nav a:hover {
        color: var(--color-fg-default);
        background: var(--color-bg-subtle);
        text-decoration: none;
      }
      .site-nav a.is-active {
        color: var(--color-accent);
        font-weight: 600;
      }
      .site-nav a.cta {
        background: var(--color-accent);
        color: #ffffff;
        font-weight: 600;
        padding: 0.5rem 1rem;
      }
      .site-nav a.cta:hover {
        background: var(--color-accent-dark);
        color: #ffffff;
      }
      .site-nav a.cta.is-active {
        color: #ffffff;
        background: var(--color-accent-dark);
      }
      @media (max-width: 640px) {
        .site-header__inner {
          flex-direction: column;
          padding: 0.75rem;
          gap: 0.5rem;
        }
        .site-nav {
          gap: 0.25rem;
          font-size: 0.85rem;
          justify-content: center;
        }
        .site-nav a {
          padding: 0.35rem 0.5rem;
          font-size: 0.85rem;
        }
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {}

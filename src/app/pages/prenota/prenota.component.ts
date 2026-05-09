import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { FormBuilder, FormArray, FormGroup, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-prenota',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf, ReactiveFormsModule],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>Prenota il tour gratuito</h1>
        <p>Vieni a scoprire Polisport Center senza impegno. Ti mostriamo tutto in 30 minuti.</p>
      </div>
    </section>

    <article class="demo-container content">
      <div class="layout">

        <aside class="info-panel">
          <div class="info-block">
            <h2>Cosa include il tour</h2>
            <ul class="info-list">
              <li>Visita guidata a tutte le strutture (palestra, piscina, campi, sale)</li>
              <li>Prova gratuita di 1 attività a scelta</li>
              <li>Consulenza personalizzata con uno dei nostri istruttori</li>
              <li>Proposta abbonamento senza pressioni</li>
            </ul>
          </div>

          <div class="info-block" *ngIf="info$ | async as info">
            <h2>Contatti diretti</h2>
            <ul class="contact-list">
              <li>
                <span class="contact-icon" aria-hidden="true">📞</span>
                <a [href]="'tel:' + info.contatti.telefono">{{ info.contatti.telefono }}</a>
              </li>
              <li>
                <span class="contact-icon" aria-hidden="true">✉️</span>
                <a [href]="'mailto:' + info.contatti.email">{{ info.contatti.email }}</a>
              </li>
              <li>
                <span class="contact-icon" aria-hidden="true">📍</span>
                <span>{{ info.indirizzo.via }}, {{ info.indirizzo.cap }} {{ info.indirizzo.citta }}</span>
              </li>
            </ul>
            <p class="info-hours">
              Lun–Ven 6:30–23:00 · Sab–Dom 8:00–21:00
            </p>
          </div>
        </aside>

        <section class="form-panel">
          <form [formGroup]="form" (ngSubmit)="onSubmit()" *ngIf="!submitted(); else thankyou" novalidate>
            <div class="form-row">
              <div class="field">
                <label for="nome">Nome e cognome <span class="required" aria-hidden="true">*</span></label>
                <input
                  id="nome"
                  type="text"
                  formControlName="nome"
                  autocomplete="name"
                  [class.is-invalid]="isInvalid('nome')"
                  required
                />
                <span class="field-error" *ngIf="isInvalid('nome')" role="alert">Inserisci nome e cognome (min 2 caratteri)</span>
              </div>
            </div>

            <div class="form-row form-row--2">
              <div class="field">
                <label for="email">Email <span class="required" aria-hidden="true">*</span></label>
                <input
                  id="email"
                  type="email"
                  formControlName="email"
                  autocomplete="email"
                  [class.is-invalid]="isInvalid('email')"
                  required
                />
                <span class="field-error" *ngIf="isInvalid('email')" role="alert">Inserisci un'email valida</span>
              </div>
              <div class="field">
                <label for="telefono">Telefono <span class="required" aria-hidden="true">*</span></label>
                <input
                  id="telefono"
                  type="tel"
                  formControlName="telefono"
                  autocomplete="tel"
                  [class.is-invalid]="isInvalid('telefono')"
                  placeholder="+39 051 ..."
                  required
                />
                <span class="field-error" *ngIf="isInvalid('telefono')" role="alert">Inserisci un numero di telefono valido</span>
              </div>
            </div>

            <fieldset class="fieldset-attivita" formArrayName="attivitaInteressate">
              <legend>Attività di interesse (opzionale — scegli fino a 3)</legend>
              <div class="checkbox-grid">
                <label *ngFor="let ctrl of attivitaControls; let i = index" class="checkbox-label">
                  <input type="checkbox" [formControlName]="i" />
                  <span>{{ nomiAttivita[i] }}</span>
                </label>
              </div>
            </fieldset>

            <div class="form-row form-row--2">
              <div class="field">
                <label for="dataPreferita">Data preferita <span class="required" aria-hidden="true">*</span></label>
                <input
                  id="dataPreferita"
                  type="date"
                  formControlName="dataPreferita"
                  [min]="minDate"
                  [class.is-invalid]="isInvalid('dataPreferita')"
                  required
                />
                <span class="field-error" *ngIf="isInvalid('dataPreferita')" role="alert">Seleziona una data</span>
              </div>
              <div class="field">
                <label for="fasciaOraria">Fascia oraria <span class="required" aria-hidden="true">*</span></label>
                <select
                  id="fasciaOraria"
                  formControlName="fasciaOraria"
                  [class.is-invalid]="isInvalid('fasciaOraria')"
                  required
                >
                  <option value="">Seleziona</option>
                  <option value="mattina">Mattina (9:00–12:00)</option>
                  <option value="pranzo">Ora di pranzo (12:00–14:00)</option>
                  <option value="pomeriggio">Pomeriggio (14:00–18:00)</option>
                  <option value="sera">Sera (18:00–21:00)</option>
                </select>
                <span class="field-error" *ngIf="isInvalid('fasciaOraria')" role="alert">Seleziona una fascia oraria</span>
              </div>
            </div>

            <div class="field">
              <label for="note">Note aggiuntive (allergie, disabilità, domande)</label>
              <textarea id="note" formControlName="note" rows="3" placeholder="Scrivi qui eventuali richieste o domande..."></textarea>
            </div>

            <div class="field field--privacy">
              <input id="privacy" type="checkbox" formControlName="privacy" [class.is-invalid]="isInvalid('privacy')" />
              <label for="privacy">
                Accetto il trattamento dei dati personali ai sensi dell'art. 6 GDPR (Reg. UE 2016/679) per la gestione
                della richiesta di tour e l'eventuale invio di informazioni commerciali da parte di Polisport Center S.r.l.
                <a href="#" (click)="$event.preventDefault()">Leggi la privacy policy completa</a>.
                <span class="required" aria-hidden="true">*</span>
              </label>
            </div>
            <span class="field-error" *ngIf="isInvalid('privacy')" role="alert">Devi accettare il trattamento dei dati per procedere</span>

            <div class="form-footer">
              <button type="submit" class="btn btn-primary" [disabled]="form.invalid">Prenota il tour gratuito</button>
              <p class="form-disclaimer">
                Demo non funzionale: nessun dato viene inviato. In produzione riceverai conferma via email e SMS entro 2 ore lavorative.
              </p>
            </div>
          </form>

          <ng-template #thankyou>
            <div class="thankyou">
              <span class="thankyou-icon" aria-hidden="true">✅</span>
              <h2>Richiesta inviata, {{ form.value['nome'] }}!</h2>
              <p>Il tuo tour è stato prenotato per il <strong>{{ form.value['dataPreferita'] }}</strong> nella fascia <strong>{{ fasciaLabel(form.value['fasciaOraria']) }}</strong>.</p>
              <p>In un sito reale riceveresti conferma all'email <strong>{{ form.value['email'] }}</strong> e un SMS al numero indicato entro 2 ore lavorative.</p>
              <button type="button" class="btn btn-secondary" (click)="reset()">Nuova richiesta</button>
            </div>
          </ng-template>
        </section>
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
      .layout {
        display: grid;
        grid-template-columns: 280px 1fr;
        gap: 3rem;
        align-items: start;
      }
      @media (max-width: 768px) {
        .layout {
          grid-template-columns: 1fr;
        }
      }
      .info-panel {
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }
      .info-block {
        background: var(--color-bg-subtle);
        border-radius: var(--radius-lg);
        padding: 1.5rem;
      }
      .info-block h2 {
        margin: 0 0 0.75rem;
        font-size: 1rem;
      }
      .info-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .info-list li {
        font-size: 0.875rem;
        color: var(--color-fg-muted);
        padding-left: 1.2rem;
        position: relative;
        line-height: 1.5;
      }
      .info-list li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--color-accent);
        font-size: 0.8rem;
      }
      .contact-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }
      .contact-list li {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
      }
      .contact-icon {
        font-size: 1rem;
        flex-shrink: 0;
      }
      .info-hours {
        margin: 0.75rem 0 0;
        font-size: 0.8rem;
        color: var(--color-fg-muted);
        font-style: italic;
      }
      .form-panel {
        background: #ffffff;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: 2rem;
      }
      .form-row {
        margin-bottom: 1rem;
      }
      .form-row--2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin-bottom: 0;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        margin-bottom: 1rem;
      }
      .field label {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--color-fg-default);
      }
      .required {
        color: var(--color-danger);
        margin-left: 0.1rem;
      }
      .field input[type="text"],
      .field input[type="email"],
      .field input[type="tel"],
      .field input[type="date"],
      .field select,
      .field textarea {
        padding: 0.55rem 0.75rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        font-family: inherit;
        font-size: 0.95rem;
        background: #ffffff;
        transition: border-color 0.15s ease;
      }
      .field input:focus,
      .field select:focus,
      .field textarea:focus {
        outline: 2px solid var(--color-accent);
        outline-offset: 1px;
        border-color: var(--color-accent);
      }
      .field input.is-invalid,
      .field select.is-invalid,
      .field textarea.is-invalid {
        border-color: var(--color-danger);
      }
      .field-error {
        font-size: 0.78rem;
        color: var(--color-danger);
        margin-top: 0.1rem;
      }
      .fieldset-attivita {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        padding: 1rem 1.25rem;
        margin-bottom: 1rem;
      }
      .fieldset-attivita legend {
        font-size: 0.85rem;
        font-weight: 600;
        padding: 0 0.25rem;
        color: var(--color-fg-default);
      }
      .checkbox-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 0.5rem;
        margin-top: 0.75rem;
      }
      .checkbox-label {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        font-size: 0.875rem;
        cursor: pointer;
      }
      .checkbox-label input[type="checkbox"] {
        accent-color: var(--color-accent);
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
      }
      .field--privacy {
        flex-direction: row;
        align-items: flex-start;
        gap: 0.5rem;
        margin-bottom: 0.25rem;
      }
      .field--privacy input[type="checkbox"] {
        accent-color: var(--color-accent);
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        margin-top: 0.1rem;
      }
      .field--privacy label {
        font-weight: 400;
        font-size: 0.82rem;
        color: var(--color-fg-muted);
        line-height: 1.5;
      }
      .field--privacy label a {
        color: var(--color-accent);
      }
      .form-footer {
        margin-top: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .btn {
        padding: 0.75rem 1.5rem;
        border-radius: var(--radius-md);
        text-decoration: none;
        font-weight: 600;
        font-size: 0.95rem;
        border: none;
        cursor: pointer;
        font-family: inherit;
        transition: all 0.15s ease;
        text-align: center;
      }
      .btn-primary {
        background: var(--color-accent);
        color: #ffffff;
      }
      .btn-primary:hover:not(:disabled) {
        background: var(--color-accent-dark);
      }
      .btn-primary:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .btn-secondary {
        background: #ffffff;
        color: var(--color-fg-default);
        border: 1px solid var(--color-border);
      }
      .btn-secondary:hover {
        background: var(--color-bg-subtle);
      }
      .form-disclaimer {
        font-size: 0.78rem;
        color: var(--color-fg-muted);
        font-style: italic;
        margin: 0;
      }
      .thankyou {
        text-align: center;
        padding: 2rem 1rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        align-items: center;
      }
      .thankyou-icon {
        font-size: 3rem;
        display: block;
      }
      .thankyou h2 {
        margin: 0;
        color: var(--color-success);
      }
      .thankyou p {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.95rem;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrenotaComponent {
  private readonly mockData = inject(MockDataService);
  private readonly fb = inject(FormBuilder);

  readonly info$ = this.mockData.info$;
  readonly submitted = signal(false);

  readonly nomiAttivita: string[] = [
    'Palestra Cardio & Pesi',
    'Piscina Semi-Olimpionica',
    'Calcio a 5',
    'Tennis',
    'Basket',
    'Padel',
    'Yoga & Pilates',
    'Spinning Room'
  ];

  readonly minDate: string = new Date(Date.now() + 86400000).toISOString().split('T')[0]!;

  readonly form: FormGroup = this.fb.nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[+0-9 ().\-]{6,20}$/)]],
    attivitaInteressate: this.fb.array(
      this.nomiAttivita.map(() => this.fb.control(false))
    ),
    dataPreferita: ['', Validators.required],
    fasciaOraria: ['', Validators.required],
    note: ['', Validators.maxLength(500)],
    privacy: [false, Validators.requiredTrue]
  });

  get attivitaControls(): AbstractControl[] {
    return (this.form.get('attivitaInteressate') as FormArray).controls;
  }

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return ctrl !== null && ctrl.invalid && ctrl.touched;
  }

  fasciaLabel(value: string): string {
    const labels: Record<string, string> = {
      mattina: 'Mattina (9:00–12:00)',
      pranzo: 'Ora di pranzo (12:00–14:00)',
      pomeriggio: 'Pomeriggio (14:00–18:00)',
      sera: 'Sera (18:00–21:00)'
    };
    return labels[value] ?? value;
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) {
      this.submitted.set(true);
    }
  }

  reset(): void {
    const attivitaFalse = this.nomiAttivita.map(() => false);
    this.form.reset({ privacy: false, attivitaInteressate: attivitaFalse });
    this.submitted.set(false);
  }
}

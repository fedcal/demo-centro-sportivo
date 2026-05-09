import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';

import type { InfoData, AttivitaData, AbbonamentiData, StaffData, OrariData, FaqData } from './types';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private readonly http = inject(HttpClient);

  // Cache stream con shareReplay per evitare richieste duplicate
  readonly info$: Observable<InfoData> = this.http
    .get<InfoData>('/assets/mock/info.json')
    .pipe(shareReplay(1));

  readonly attivita$: Observable<AttivitaData> = this.http
    .get<AttivitaData>('/assets/mock/attivita.json')
    .pipe(shareReplay(1));

  readonly abbonamenti$: Observable<AbbonamentiData> = this.http
    .get<AbbonamentiData>('/assets/mock/abbonamenti.json')
    .pipe(shareReplay(1));

  readonly staff$: Observable<StaffData> = this.http
    .get<StaffData>('/assets/mock/staff.json')
    .pipe(shareReplay(1));

  readonly orari$: Observable<OrariData> = this.http
    .get<OrariData>('/assets/mock/orari.json')
    .pipe(shareReplay(1));

  readonly faq$: Observable<FaqData> = this.http
    .get<FaqData>('/assets/mock/faq.json')
    .pipe(shareReplay(1));
}

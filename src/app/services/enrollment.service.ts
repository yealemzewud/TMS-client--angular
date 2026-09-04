import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { Enrollment } from '../models/enrollment.model';

type EnrollmentListResponse =
  | Enrollment[]
  | {
      entities?: unknown;
      items?: unknown;
      data?: unknown;
      value?: unknown;
      $values?: unknown;
    };

@Injectable({
  providedIn: 'root',
})
export class EnrollmentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.enrollmentApiUrl}/enrollments`;

  getAll(): Observable<Enrollment[]> {
    return this.http
      .get<EnrollmentListResponse>(this.baseUrl, { withCredentials: true })
      .pipe(map((response) => this.toEnrollmentArray(response)));
  }

  approve(id: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${id}/approve`, {}, { withCredentials: true });
  }

  private toEnrollmentArray(response: EnrollmentListResponse | null | undefined): Enrollment[] {
    if (response == null || typeof response !== 'object') {
      return [];
    }

    if (Array.isArray(response)) {
      return response;
    }

    const candidates = [
      response.entities,
      response.items,
      response.data,
      response.value,
      response.$values,
    ];

    return candidates.find(Array.isArray) ?? [];
  }
}
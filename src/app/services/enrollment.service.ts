import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

import { environment } from "../../environments/environment";
import { Enrollment } from "../models/enrollment.model";

type EnrollmentResponse = Enrollment[] | { items: Enrollment[] };

@Injectable({ providedIn: "root" })
export class EnrollmentService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/enrollments`;

  getAll(): Observable<Enrollment[]> {
    return this.http.get<EnrollmentResponse>(this.baseUrl).pipe(
      map((response) => (Array.isArray(response) ? response : response.items)),
    );
  }

  approve(id: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${id}/approve`, {});
  }
}

import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable, tap } from 'rxjs';

import { environment } from '../../environments/environment';

export interface TmsUser {
  displayName: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.authApiUrl}/auth`;
  readonly currentUser = signal<TmsUser | null>(null);

  hasRole(role: string): boolean {
    const user = this.currentUser();
    return user?.role === role || user?.role === 'Admin';
  }

  restoreSession(): Observable<TmsUser> {
    return this.http
      .get<TmsUser>(`${this.baseUrl}/me`, { withCredentials: true })
      .pipe(tap((user) => this.currentUser.set(user)));
  }

  async login(credentials: LoginRequest): Promise<void> {
    await firstValueFrom(
      this.http.post<void>(`${this.baseUrl}/login`, credentials, { withCredentials: true }),
    );

    const user = await firstValueFrom(
      this.http.get<TmsUser>(`${this.baseUrl}/me`, { withCredentials: true }),
    );

    this.currentUser.set(user);
  }
}

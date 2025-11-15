import { Injectable } from '@angular/core';
import { AuthStorageService } from './auth-storage.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // store the URL so we can redirect after logging in
  redirectUrl: string | null = null;

  constructor(private authStorageService: AuthStorageService) {}

  public async isAuthenticated(): Promise<boolean> {
    const hasSession = await this.authStorageService.gethasSession();
    return hasSession;
  };

};
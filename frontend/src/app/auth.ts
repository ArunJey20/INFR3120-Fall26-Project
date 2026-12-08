import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  constructor(private http: HttpClient) {}

  // Registers a new user
  register(username: string, password: string) {
    return this.http.post('/users/register', {
      username: username,
      password: password
    });
  }

  // Logs the user into ShiftTrack
  login(username: string, password: string) {
    return this.http.post('/users/login', {
      username: username,
      password: password
    });
  }

  // Logs the user out
  logout() {
    return this.http.post('/users/logout', {});
  }

  // Checks if the user is logged in
  status() {
    return this.http.get<{
      loggedIn: boolean;
      username?: string;
    }>('/users/status');
  }
}
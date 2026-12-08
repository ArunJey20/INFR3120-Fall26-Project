import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private apiUrl = 'https://shifttrack-backend.onrender.com/users';

  constructor(private http: HttpClient) {}

  // Registers a new user
  register(username: string, password: string) {
    return this.http.post(this.apiUrl + '/register', {
      username: username,
      password: password
    }, { withCredentials: true });
  }

  // Logs the user into ShiftTrack
  login(username: string, password: string) {
    return this.http.post(this.apiUrl + '/login', {
      username: username,
      password: password
    }, { withCredentials: true });
  }

  // Logs the user out
  logout() {
    return this.http.post(this.apiUrl + '/logout', {},
      { withCredentials: true });
  }

  // Checks if the user is logged in
  status() {
    return this.http.get<{
      loggedIn: boolean;
      username?: string;
    }>(this.apiUrl + '/status',
      { withCredentials: true });
  }
}
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  loggedIn = signal(false);

  constructor(private auth: Auth, private router: Router) {}

  ngOnInit() {
    this.checkStatus();

    // Checks login status when changing pages
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkStatus();
      }
    });
  }

  // Checks if the user is logged in
  checkStatus() {
    this.auth.status().subscribe({
      next: (result) => {
        this.loggedIn.set(result.loggedIn);
      },
      error: () => {
        this.loggedIn.set(false);
      }
    });
  }

  // Logs the user out
  logout() {
    this.auth.logout().subscribe({
      next: () => {
        this.loggedIn.set(false);
        this.router.navigate(['/login']);
      },
      error: () => {
        alert('Logout failed');
      }
    });
  }
}
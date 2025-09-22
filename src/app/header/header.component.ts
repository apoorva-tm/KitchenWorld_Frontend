import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']   // ✅ corrected (plural)
})
export class HeaderComponent implements OnInit {

  isLoggedIn: boolean = false;
  isUserName: string = "";

  constructor(private route: Router) {}   // ✅ moved outside ngOnInit

  ngOnInit(): void {
    if (sessionStorage.getItem('token') && JSON.parse(sessionStorage.getItem('user') || "null")) {
      this.isLoggedIn = true;
      this.isUserName = JSON.parse(sessionStorage.getItem('user') || "null").username;
    } else {   // ✅ added else for clarity
      this.isLoggedIn = false;
      this.isUserName = "";
    }
  }

  logout() {
    sessionStorage.clear();
    this.isLoggedIn = false;
    this.isUserName = "";
    this.route.navigateByUrl('/');
  }
}

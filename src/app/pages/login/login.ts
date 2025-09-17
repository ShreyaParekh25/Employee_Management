import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {
showSignup = true;

  switchToSignup() {
    debugger;
     console.log('Switching to Signup');
    this.showSignup = true;
  }

  switchToLogin() {
    debugger;
     console.log('Switching to Login');
    this.showSignup = false;
  }
}

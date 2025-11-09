import { Component } from '@angular/core';
// import Material toolbar component
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'app-welcome',
  imports: [MatToolbar],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent {

}

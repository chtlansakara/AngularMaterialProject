import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// importing Angular Material modules
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
// importing our components
import { LoginComponent } from "./components/login/login.component";

 @Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule, LoginComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'AngularMaterialProject';
}

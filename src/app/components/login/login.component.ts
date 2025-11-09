import { Component, inject } from '@angular/core';
// import Material components
  // For input field
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
  // For the button component
import {MatButtonModule} from '@angular/material/button';
  // For snack bar
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
  // For progress spinner
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

//import modules for reactive form
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
//import common module to use *ngIf directive in HTML template
import {NgIf} from '@angular/common';
//import router to use router paths in the application
import { Router } from '@angular/router';



@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatSnackBarModule, MatProgressSpinnerModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  
  form : FormGroup;

  //flag variable for loading the dashboard when user credentials are valid
  loading: boolean = false;

  //initialization of form group variable in constructor & the snackbar & the router
  constructor(private fb: FormBuilder, private _snackBar: MatSnackBar, private router: Router){
    this.form = this.fb.group({
      username:['', Validators.required],
      password:['', Validators.required]
    })
  }

  //method for login()
  login(){
    const user : string = this.form.value.username;
    const pw : string = this.form.value.password;
    //mock up login
    if(user === 'cht' && pw === '7777'){
      //direct to dashboard 
      this.fakeloading();
    }else{
      //show an error
      this.error();
      //reset form after showing the error
      this.form.reset();
    }
  }


  //method for snackBar
  error(){
    this._snackBar.open("Invalid credentials!",'Close',{
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      duration: 3000
    } );
  }


  //method to load when user credentials are valid
  fakeloading(){
    this.loading = true;
    //to remove loading after 2 seconds
    setTimeout(()=>{
      this.loading = false;
      //redirect to dashboard
      this.router.navigate(['/dashboard']);
    }, 2000);
  }


}

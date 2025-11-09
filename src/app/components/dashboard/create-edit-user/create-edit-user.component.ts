import { Component } from '@angular/core';
// import Material toolbar component
import { MatToolbar } from '@angular/material/toolbar';
//import Material card component
import {MatCardModule} from '@angular/material/card';
//import Material Grid list component to set the layout of page
import {MatGridListModule} from '@angular/material/grid-list';
// import Material Form Field component & Input module to create the form
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
// import Material Select 
import {MatSelectModule} from '@angular/material/select';
//import Material Button
import { MatButtonModule } from '@angular/material/button';
//import RouterLink - to go back to previous page button action
  //ActivatedRoute is for the edit user to dynamically get id of the user
import { ActivatedRoute, RouterLink } from '@angular/router';

//import reactive forms to add edit user feature
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
//importing the User interface to get User type
import { User } from '../../../interfaces/user';
//import User service to create a new user
import { UserService } from '../../../services/user.service';
//import Router service to re-direct to the Users page after creating a new user
import{Router} from '@angular/router';
//import Material Snackbar module to show the user creation message
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

//import OnInit interface to implement it - to change toolbar text add/edit user
import { OnInit } from '@angular/core';



@Component({
  selector: 'app-create-edit-user',
  imports: [MatToolbar, MatCardModule, MatGridListModule, MatFormField, MatInputModule, MatSelectModule, MatButtonModule, RouterLink, ReactiveFormsModule, MatSnackBarModule],
  templateUrl: './create-edit-user.component.html',
  styleUrl: './create-edit-user.component.scss'
})
export class CreateEditUserComponent implements OnInit {
  //to edit the user we need id as a number & to create it is undefined
  idUser: number | undefined;

  //to change toolbar text add/edit dynamically when the page loads
  addOrEdit : string = 'Add';
  //to change submit button text to 'Edit' dynamically
  buttonText: string = 'Create';

  //binding form elements to the class properties
  form: FormGroup;

  constructor(private fb: FormBuilder, private userService: UserService, private router: Router, 
    private _snackBar: MatSnackBar, private aRoute: ActivatedRoute){
    //binding the form variable 
    this.form = this.fb.group({
      username: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      sex: ['', Validators.required],
    });

      //this.aRoute.snapshot.params['id'];
      //check if the router path works
      // console.log(this.aRoute.snapshot.params['id']);
    
      //set the idUser value to the parameter passed by the router path
    this.idUser= this.aRoute.snapshot.params['id'];
    // console.log(this.idUser);
  
  }

  //life cycle hook to change the displayed text on toolbar 
    //to add or edit user
  ngOnInit():void{
    if(this.idUser === undefined){
      //change to - add user
    }else{
      //change to -edit user
      this.addOrEdit = 'Edit';
      //call the method to get the chosen user into input fields
      this.getUser(this.idUser);
      //change submit button text 
      this.buttonText= 'Update';
    }
  }

  //method to save a new user
  saveUser(){
    //creating the User object from form data
    const user: User = {
      userName : this.form.value.username,
      firstName: this.form.value.firstName,
      lastName: this.form.value.lastName,
      sex: this.form.value.sex
    }
    //to check if we are getting the user object correct
    // console.log(user);


    //check if the user id is there
    if(this.idUser=== undefined){
      this.addUser(user);
    }else{
      this.editUser(user, this.idUser);
    }

  }

  //method to add new user
  addUser(user: User){
    //saving the user -using User service
    this.userService.addUser(user);

    //re-directing back to Users page with Users list
    this.router.navigate(['/dashboard/users']);

    //showing the message
    this._snackBar.open('The user was created successfully!', 'Close', {
      horizontalPosition:'center',
      verticalPosition: 'bottom',
      duration: 2000
    });

    //to check the form 
    // console.log(this.form);
  }

  //method to edit user
  editUser(user: User, idUser: number){
    this.userService.editUser(user, idUser);

    //re-directing back to Users page with Users list
    this.router.navigate(['/dashboard/users']);

    //showing the message
    this._snackBar.open('The user was updated successfully!', 'Close', {
      horizontalPosition:'center',
      verticalPosition: 'bottom',
      duration: 2000
    });
  }




  //method to get user when editing an user
  getUser(index: number){
    const user: User = this.userService.getUser(index);
    //check if we get the user 
    console.log(user);

    //fill the form fields with user's info
      //setValue() -> must set values to all the mentioned properties 
      //patchValue() -> can set values as the preference
    this.form.patchValue({
      username: user.userName,
      firstName: user.firstName,
      lastName : user.lastName,
      sex : user.sex
    });
    

  }

}

import { Injectable } from '@angular/core';

// import information to populate the table
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  usersList: User[] = [
  {userName: 'cht', firstName: 'Chathurangi', lastName: 'Lansakara', sex: 'Female'},
  {userName: 'ymr', firstName: 'Rangika', lastName: 'Dilshan', sex: 'Male'},
  {userName: 'kuriana', firstName: 'Tippy', lastName: 'Lansakara', sex: 'Male'},
  {userName: 'laaya', firstName: 'Laaya', lastName: 'Lansakara', sex: 'Female'},
  {userName: 'jayani', firstName: 'Jayani', lastName: 'Samarasekara', sex: 'Female'},
  {userName: 'kalana', firstName: 'Kalana', lastName: 'Vithange', sex: 'Male'},
  {userName: 'tim', firstName: 'Timmy', lastName: 'Lansakara', sex: 'Male'},
  {userName: 'manikkate', firstName: 'Shole', lastName: 'Lansakara', sex: 'Female'},
  {userName: 'nad', firstName: 'Nadeesha', lastName: 'Amunupura', sex: 'Female'},
  {userName: 'sav', firstName: 'Savini', lastName: 'Koralage', sex: 'Female'},
  ];

  constructor() { }

  //method to get a copy of users list - as an array
  getUsersList() {
    return this.usersList.slice()
  }

  //method to delete a user from the users list
  deleteUser(index: number){
    this.usersList.splice(index,1);
  }

  //method to create a user
  addUser(user: User){
    //add new user to the users list - 
      //push() method adds to the end of the list, while unshift() methods adds to the start of the list
    this.usersList.unshift(user);
  }

  //method to get user
  getUser(index: number) : User {
    return this.usersList[index];
  }

  //method to edit user
  editUser(user: User, idUser: number){
    this.usersList[idUser].userName = user.userName;
    this.usersList[idUser].firstName = user.firstName;
    this.usersList[idUser].lastName = user.lastName;
    this.usersList[idUser].sex = user.sex;

  }

}

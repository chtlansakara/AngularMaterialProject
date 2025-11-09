import { AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
// import Material toolbar component
import { MatToolbar } from '@angular/material/toolbar';
//import Material table component - and the dataSource module for filter feature
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
//import Material icons component
import { MatIcon } from '@angular/material/icon';
//import Material Tooltip component
import {MatTooltip} from '@angular/material/tooltip';



// import Material components for filter feature
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';

// import Material components for the pagination feature
import {MatPaginator} from '@angular/material/paginator';

// import Material components for the sorting feature
import { MatSort, MatSortModule } from '@angular/material/sort';


//import the user service class to get users list array
import { UserService } from '../../../services/user.service';

//import the user interface to get the User type for the data source for table
import { User } from '../../../interfaces/user';
//import ngIf directive to show a message when there are no users in the table
import { NgIf } from '@angular/common';

// import Material Snackbar component to show a message when a user is deleted
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

//import Material Button component for new user creation
import { MatButtonModule } from '@angular/material/button';

// import RouterLink to navigate to create User page
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-users',
  imports: [MatToolbar, MatTableModule, MatIcon, MatTooltip, MatInputModule, MatFormFieldModule, MatPaginator, MatSort, MatSortModule, NgIf, MatSnackBarModule, MatButtonModule, RouterLink],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements AfterViewInit, OnInit {
  // column names in an array
  displayedColumns: string[] = ['userName','firstName','lastName', 'sex', 'actions'];
  //  table data from an external array - without the filter we can use an array
    // dataSource = USERS_LIST;

  //to filter data - need an instance of dataSource object

      //when using an array of userslist instead of service class
      //dataSource = new MatTableDataSource (USERS_LIST);
  dataSource = new MatTableDataSource <User>;

  //constructor injected with user sercvice class to use it to get users list
  constructor(private usersService: UserService, private _snackBar: MatSnackBar){
  }


  applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  //for paginator
  @ViewChild(MatPaginator) paginator! : MatPaginator; 

  //for sorting feature
  @ViewChild(MatSort) sort! : MatSort;
  
  
  //for the pagination feature - the life cycle hook is used
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    //for sorting feature
    this.dataSource.sort = this.sort; 
  }

  //to use the life cycle hook to load the table when the component is initiated
  ngOnInit(): void {
      this.getUsersList();
  }




   //method to get users list using the User service class
  getUsersList(){
    //get users list from the service class as an array
    const listUsers: User[] = this.usersService.getUsersList();
    //apply the users list retrieved to the dataSource for the table
    this.dataSource = new MatTableDataSource(listUsers);

  

  }

  //event listener method for delete user click
  deleteUser(index: number){
    this.usersService.deleteUser(index);
    //after deletion -refresh the table 
    this.getUsersList();
    //show a message of deletion
    this.deleteMessage();
  }


  //method for snackbar
  deleteMessage(){
    this._snackBar.open('User was deleted successfully.','Close', {
      horizontalPosition:'center',
      verticalPosition: 'bottom',
      duration: 2000
    });
  }


}

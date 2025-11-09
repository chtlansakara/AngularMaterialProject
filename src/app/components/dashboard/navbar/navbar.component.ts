import { Component, OnInit } from '@angular/core';
// importing Material components
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
//importing Routerlink
import { RouterLink } from "@angular/router";
//importing the service class to get data for menu
import { MenuService } from '../../../services/menu.service';
//importing the Menu interface to create an array of Menu objects
import { Menu } from '../../../interfaces/menu';
// importing the NgFor directive
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, RouterLink, NgFor],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit{
  // to contain the data - menu object list from the backend
  menuList : Menu[] = [];


  // injecting the menu service class instance to the constructor
  constructor(private menuService: MenuService){
  }

  //the method of the OnInit interface
  ngOnInit(): void {
      this.setMenu();
  }



  //method to set up the menu from the data received
  setMenu(){
    this.menuService.getMenu().subscribe(data => {
      // To check if data is retrieved
      // console.log(data);
      // To save data to local variable
      this.menuList = data;
    })
  }
}

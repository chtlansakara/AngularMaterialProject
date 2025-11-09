import { Injectable } from '@angular/core';
// importing HttpClient service
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Menu } from '../interfaces/menu';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private http: HttpClient) { }

  //method to get data from backend
  getMenu(): Observable<Menu[]> {
    return this.http.get<Menu[]>('/data/menu.json');
  }


}

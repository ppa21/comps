import { Component } from '@angular/core';
import { Divider } from "../../shared/divider/divider";
import { ItemList } from '../item-list/item-list';
import { Statistics } from "../statistics/statistics";

@Component({
  selector: 'app-views-home',
  imports: [Statistics, Divider, ItemList],
  templateUrl: './views-home.html',
  styleUrl: './views-home.css',
})
export class ViewsHome {
  stats = [
    { value: 3, label: '# of Users' },
    { value: 33, label: 'Revenue' },
    { value: 333, label: 'Reviews' }
  ];

  items = [
    { image: 'C:\Users\Pruthviraj Patel\Desktop\comps\public\favicon.ico', title: 'Couch', description: 'This is a fantastic couch to sit on' },
    { image: 'public\favicon.ico', title: 'Dresser', description: 'This is a great dresser to put stuff in' }
  ];
}

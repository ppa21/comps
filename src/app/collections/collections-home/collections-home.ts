import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Divider } from "../../shared/divider/divider";
import { Biography } from "../biography/biography";
import { Table } from "../table/table";
import { TabsComponent } from "../tabs/tabs";

@Component({
  selector: 'app-collections-home',
  imports: [Table, Divider, Biography, TabsComponent, RouterOutlet, RouterLink, RouterLinkActive],
  standalone: true,
  templateUrl: './collections-home.html',
  styleUrl: './collections-home.css',
})
export class CollectionsHome {
  data = [
    { name: 'John Doe', age: 28, job: 'Software Engineer', employed: true },
    { name: 'Jane Smith', age: 34, job: 'Graphic Designer', employed: false },
    { name: 'Sam Johnson', age: 45, job: 'Project Manager', employed: true },
  ];

  headers = [
    { key: 'employed', label: 'Employed' },
    { key: 'name', label: 'Name' }, 
    { key: 'age', label: 'Age' },
    { key: 'job', label: 'Job' }
  ];
}

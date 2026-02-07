import { NgClass, NgForOf } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table',
  imports: [NgForOf, NgClass],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
  @Input() data: any[] = [];
  @Input() headers: { key: string; label: string }[] = [];
  @Input() classNames: string = '';
}

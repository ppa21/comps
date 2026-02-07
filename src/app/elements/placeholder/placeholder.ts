import { Component, Input } from '@angular/core';
import { Times } from "../times";

@Component({
  selector: 'app-placeholder',
  imports: [Times],
  templateUrl: './placeholder.html',
  styleUrl: './placeholder.css',
})
export class Placeholder {
  @Input() header: boolean = true;
  @Input() lines: number = 3;
}

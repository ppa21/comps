import { Component } from '@angular/core';
import { Divider } from "../../shared/divider/divider";
import { Placeholder } from "../placeholder/placeholder";
import { Segment } from "../segment/segment";

@Component({
  selector: 'app-elements-home',
  standalone: true,
  templateUrl: './elements-home.html',
  styleUrls: ['./elements-home.css'],
  imports: [Placeholder, Divider, Segment],
})
export class ElementsHome {

}

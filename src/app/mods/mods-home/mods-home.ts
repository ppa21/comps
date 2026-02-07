import { Component } from '@angular/core';
import { Biography } from "../../collections/biography/biography";
import { Divider } from '../../shared/divider/divider';
import { Accordion } from "../accordion/accordion";
import { Modal } from "../modal/modal";

@Component({
  selector: 'app-mods-home',
  imports: [Modal, Divider, Biography, Accordion],
  templateUrl: './mods-home.html',
  styleUrl: './mods-home.css',
})
export class ModsHome {
  modalOpen = false; 


  onClick() {  
    this.modalOpen = !this.modalOpen;  
  }
}

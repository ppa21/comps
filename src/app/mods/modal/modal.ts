import { Component, ElementRef, EventEmitter, Output } from '@angular/core';
import { Divider } from "../../shared/divider/divider";

@Component({
  selector: 'app-modal',
  imports: [Divider],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  @Output() close = new EventEmitter();

  constructor(private elementRef: ElementRef) { }

  ngOnInit() {
    document.body.appendChild(this.elementRef.nativeElement);
  }

  ngOnDestroy() {
    this.elementRef.nativeElement.remove();
  }

  onCloseClick() {
    this.close.emit();
  }
}

import { Directive, EventEmitter, HostBinding, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[appUstbeDobas]',
})
export class UstbeDobas {
  @HostBinding('class.beleesett') beleesett:boolean = false;
  @Output() output = new EventEmitter<string>();
  
  @HostListener('click') 
  onClick(){
    this.beleesett=true;
    this.output.emit("Egy újabb összetevő a főzetben!");
  }
}

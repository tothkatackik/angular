import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appSzemmelVeres]',
})
export class SzemmelVeres {
  @HostBinding('class.megatkozott') megatkozott:boolean = false
  timeout:any;
  @HostListener('mouseenter')
  onAtkozas() {
    this.timeout = setTimeout(() => {
      this.megatkozott=true;
    }, 2000);
  }
  @HostListener('mouseleave')
  onNemAtkozas() {
    clearTimeout(this.timeout);
    this.megatkozott=false;
  }
}

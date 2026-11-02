import { Component, Input, Output, EventEmitter, SimpleChange } from '@angular/core';
import { Gladiator } from './gladiator.model';

@Component({
  imports: [],
  selector: 'app-gladiator',
  styleUrl: './gladiator.component.scss',
  templateUrl: './gladiator.component.html',
})
export class GladiatorComponent {
  @Input() gladiator!:Gladiator;
  @Input() inArena:boolean=false;

  @Output() clickyticky = new EventEmitter<Gladiator>();
  @Output() caesarsChoice = new EventEmitter<boolean>(); // SHIIIIZAAAAAAA

  clicky()
  {
    this.clickyticky.emit(this.gladiator);
  }

  caesar(event:Event, choice:boolean)
  {
    event.stopPropagation();
    this.caesarsChoice.emit(choice);
  }

  ngOnChanges(change:SimpleChange) {
    console.log(change);
  }
}

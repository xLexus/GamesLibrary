import { CommonModule } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inputpropio',
  imports: [CommonModule, FormsModule],
  templateUrl: './inputpropio.html',
  styleUrl: './inputpropio.css'
})
export class Inputpropio {
  @Input() label: string = '';
  @Input() placeholder: string = '';
  @Input() type: string = 'text';
  @Input() name: string = '';
  @Input() value: string = '';
}

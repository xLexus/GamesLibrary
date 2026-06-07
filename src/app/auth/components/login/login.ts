import { Component } from '@angular/core';
import { MatIconModule, MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from '@angular/platform-browser';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from '@angular/material/button';
import { Button } from '../../../components/button/button';
import { Inputpropio } from '../../../components/inputpropio/inputpropio';


@Component({
  selector: 'app-login',
  imports: [MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    Button,
    Inputpropio],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

}

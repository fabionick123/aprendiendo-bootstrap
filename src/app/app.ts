import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AprendiendoBootstrap} from './aprendiendo-bootstrap/aprendiendo-bootstrap';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AprendiendoBootstrap],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('aprendiendo-bootstrap');
}

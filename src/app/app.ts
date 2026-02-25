import { Component, signal } from '@angular/core';
import {ProductComponent} from './product/product.component';

@Component({
  selector: 'app-root',
  imports: [ ProductComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('demo-signal-store');
}

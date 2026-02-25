import {Component, inject} from '@angular/core';
import {ProductStore} from './product.store';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-product-table',
  standalone: true,
  templateUrl: './product-table.component.html',
  styleUrl: 'product.component.css',
  imports: [CurrencyPipe]
})
export class ProductTableComponent {
  readonly store = inject(ProductStore);
}

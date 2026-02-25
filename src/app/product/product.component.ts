import {Component, inject} from '@angular/core';
import {ProductStore} from './product.store';
import {DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  templateUrl: 'product.component.html',
  imports: [DecimalPipe],
  providers: [ProductStore]
})
export class ProductComponent {
  readonly store = inject(ProductStore);
}

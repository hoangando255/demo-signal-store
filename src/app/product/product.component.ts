import {Component, inject} from '@angular/core';
import {ProductStore} from './product.store';
import {ProductFormComponent} from './product-form.component';
import {ProductTableComponent} from './product-table.component';

@Component({
  selector: 'app-product',
  standalone: true,
  templateUrl: 'product.component.html',
  imports: [ ProductFormComponent, ProductTableComponent],
  styleUrl: 'product.component.css',
  providers: [ProductStore]
})
export class ProductComponent {
  readonly store = inject(ProductStore);
}

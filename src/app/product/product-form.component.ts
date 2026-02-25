import {Component, effect, inject} from '@angular/core';
import {NonNullableFormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {ProductStore} from './product.store';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: 'product.component.css'
})
export class ProductFormComponent {
  readonly store = inject(ProductStore);
  private fb = inject(NonNullableFormBuilder);

  productForm = this.fb.group({
    name: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(1)]],
    description: ['']
  });
  constructor(){
    effect(() => {
      const selected = this.store.selectedProduct();
      if (selected) {
        this.productForm.patchValue(selected);
      } else{
        this.productForm.reset();
      }
    });
  }

  onSubmit(){
    if(this.productForm.invalid) return;
    const val = this.productForm.getRawValue();
    const selected = this.store.selectedProduct();
    if (selected){
      this.store.updateProduct({...selected, ...val});
    } else{
      this.store.addProduct(val);
    }
  }
}

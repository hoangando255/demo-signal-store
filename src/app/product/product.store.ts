import {computed} from '@angular/core';
import {patchState, signalStore, withComputed, withMethods, withState} from '@ngrx/signals';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}
type ProductState = {
  products: Product[];
  selectedId: number | null;
  loading: boolean;
};
const initialState: ProductState = {
  products:[
    {id: 1, name: 'Iphone 15', price: 4000, description: 'Apple' },
    {id: 2, name: 'Samsung S24', price: 2000, description: 'Samsung'},
  ],
  selectedId: null,
  loading: false,
};
export const ProductStore = signalStore(
  {providedIn: 'root'},
  withState(initialState),

  withComputed((store) => ({
    selectedProduct: computed(() =>
    store.products().find(p => p.id === store.selectedId()) || null
    ),
    totalProducts: computed(() => store.products().length)
})),
  withMethods((store) => ({
    selectProduct(id: number | null) {
      patchState(store, {selectedId: id});
    },
    addProduct(product: Omit<Product, 'id'>){
      const newProduct = {...product, id:Date.now()};
      patchState(store, {products: [...store.products(), newProduct] });
    },
    updateProduct(updatedProduct: Product) {
      const updated = store.products().map(p => p.id === updatedProduct.id ? updatedProduct : p);
      patchState(store, {products: updated, selectedId: null});
    },
    deleteProduct(id: number){
      patchState(store, {
        products: store.products().filter(p => p.id !== id),
        selectedId: store.selectedId() === id ? null : store.selectedId()
      });
    }
  }))
);

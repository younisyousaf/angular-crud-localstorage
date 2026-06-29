import { Routes } from '@angular/router';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./product-list/product-list.component')
        .then(m => m.ProductListComponent)
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./product-add/product-add.component')
        .then(m => m.ProductAddComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./product-edit/product-edit.component')
        .then(m => m.ProductEditComponent)
  }
];

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { ProductFormComponent, ProductFormData } from '../../../shared/components/product-form/product-form.component';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [ProductFormComponent],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.scss'
})
export class ProductAddComponent {

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  onSubmit(data: ProductFormData): void {
    this.productService.create(data);
    this.router.navigate(['/products']);
  }

  onCancel(): void {
    this.router.navigate(['/products']);
  }
}

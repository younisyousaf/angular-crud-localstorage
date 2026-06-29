import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/models/interface/product.interface';
import { ProductService } from '../../../core/services/product.service';
import { ProductFormComponent, ProductFormData } from '../../../shared/components/product-form/product-form.component';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, ProductFormComponent],
  templateUrl: './product-edit.component.html',
  styleUrl: './product-edit.component.scss'
})
export class ProductEditComponent implements OnInit {

  product: Product | null = null;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.router.navigate(['/products']);
      return;
    }

    const found = this.productService.getById(id);

    if (!found) {
      this.notFound = true;
      return;
    }

    this.product = found;
  }

  onSubmit(data: ProductFormData): void {
    if (!this.product) return;
    this.productService.update(this.product.id, data);
    this.router.navigate(['/products']);
  }

  onCancel(): void {
    this.router.navigate(['/products']);
  }
}

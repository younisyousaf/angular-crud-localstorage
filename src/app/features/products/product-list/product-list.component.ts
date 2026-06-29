import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/interface/product.interface';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit, OnDestroy {

  products: Product[] = [];
  deleteTargetId: string | null = null;
  private subscription!: Subscription;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.subscription = this.productService.products$.subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (err) => {
        console.error('Error loading products', err);
      }
    });
  }

  ngOnDestroy(): void {

    this.subscription.unsubscribe();
  }

  goToAdd(): void {
    this.router.navigate(['/products/add']);
  }

  goToEdit(id: string): void {
    this.router.navigate(['/products/edit', id]);
  }

  confirmDelete(id: string): void {
    this.deleteTargetId = id;
  }

  deleteProduct(): void {
    if (this.deleteTargetId) {
      this.productService.delete(this.deleteTargetId);
      this.deleteTargetId = null;
    }
  }

  cancelDelete(): void {
    this.deleteTargetId = null;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.cancelDelete();
  }
}

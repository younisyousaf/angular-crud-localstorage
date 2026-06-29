import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../core/models/interface/product.interface';
import { Category } from '../../../core/models/enums/category.enum';

export interface ProductFormData {
  name: string;
  category: Category;
  price: number;
  stock: number;
  description: string;
}

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnChanges {

  @Input() product: Product | null = null;

  @Input() submitLabel: string = 'Submit';

  @Output() formSubmit = new EventEmitter<ProductFormData>();

  @Output() cancelled = new EventEmitter<void>();

  categories = Object.values(Category);

  formData: ProductFormData = this.emptyForm();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      if (this.product) {
        const { name, category, price, stock, description } = this.product;
        this.formData = { name, category, price, stock, description };
      } else {
        this.formData = this.emptyForm();
      }
    }
  }

  onSubmit(): void {
    this.formSubmit.emit({ ...this.formData });
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  private emptyForm(): ProductFormData {
    return {
      name: '',
      category: Category.Electronics,
      price: 0,
      stock: 0,
      description: ''
    };
  }
}

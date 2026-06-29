import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { Product } from '../models/interface/product.interface';
import { Category } from '../models/enums/category.enum';

const STORAGE_KEY = 'ng_products';

@Injectable({
  providedIn: 'root',
  // providedIn: 'child',

})
export class ProductService {

  private productsSubject = new BehaviorSubject<Product[]>(this.loadFromStorage());

  products$: Observable<Product[]> = this.productsSubject.asObservable();

  getAll(): Product[] {
    return this.productsSubject.getValue();
  }

  getById(id: string): Product | undefined {
    return this.getAll().find(p => p.id === id);
  }

  create(data: Omit<Product, 'id' | 'createdAt'>): void {
    const newProduct: Product = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    const updated = [...this.getAll(), newProduct];
    this.persist(updated);
  }

  update(id: string, data: Omit<Product, 'id' | 'createdAt'>): void {
    const updated = this.getAll().map(p =>
      p.id === id ? { ...p, ...data } : p
    );
    this.persist(updated);
  }

  delete(id: string): void {
    const updated = this.getAll().filter(p => p.id !== id);
    this.persist(updated);
  }

  private persist(products: Product[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    this.productsSubject.next(products);
    }

  private loadFromStorage(): Product[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }
}

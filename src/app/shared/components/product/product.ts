import { Component, inject, OnDestroy, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { ProductInterface } from '../../../interface/product';
import { Subscription } from 'rxjs';
import { Lodning } from "../lodning/lodning";

@Component({
  selector: 'app-product',
  imports: [Lodning],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit, OnDestroy {
  products: ProductInterface[] = [];
  subscription!: Subscription;
  isLoading = false;

  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.isLoading = true;

    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    this.subscription = this.productService.getProducts().subscribe({
      next: (res) => {
        this.products = res.data || [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
        this.products = [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}

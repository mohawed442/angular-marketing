import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductInterface } from '../interface/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  api: string = 'http://localhost:3000/product';
  url: string = '';
  constructor(private httpClient: HttpClient) {}

  // service
  getProducts(): Observable<{ data: ProductInterface[] }> {
    return this.httpClient.get<{ data: ProductInterface[] }>(this.api);
  }

  getProductById(id: string) {
    this.url = `${this.api}/${id}`;
    return this.httpClient.get(this.url);
  }
  getProductBySlug(slug: string) {
    this.url = `${this.api}/slug/${slug}`;
    return this.httpClient.get(this.url);
  }
  getProductByCategory(category: string) {
    this.url = `${this.api}/category/${category}`;
    return this.httpClient.get(this.url);
  }

  createProduct(product: any) {
    this.url = `${this.api}`;
    return this.httpClient.post(this.url, product);
  }

  updateProduct(product: any) {
    this.url = `${this.api}/${product._id}`;
    return this.httpClient.put(this.url, product);
  }
}

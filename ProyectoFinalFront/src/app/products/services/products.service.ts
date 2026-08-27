import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product, ProductResponse } from '@products/interfaces/product.interface';
import { Observable, tap } from 'rxjs';
import { environment } from 'src/environments/environment.development';

const baseUrl = environment.baseUrl;

@Injectable({providedIn: 'root'})
export class ProductsService {
  private http = inject(HttpClient);

  getProducts(): Observable<ProductResponse>{
    return this.http.get<ProductResponse>(`${baseUrl}/products`)
    .pipe(tap((resp)=> console.log(resp)))
  }

 getProductByIdSlug(idSlug:string): Observable<Product>{
    return this.http.get<Product>(`${baseUrl}/products/${idSlug}`).pipe(tap((resp) => console.log(resp)));
  }

}

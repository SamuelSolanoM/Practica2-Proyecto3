import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { IProductList } from '../../../interfaces';
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  @Input() productsList: IProductList[] = [];
  @Output() callEditMethod: EventEmitter<IProductList> = new EventEmitter<IProductList>();
  @Output() callDeleteMethod: EventEmitter<IProductList> = new EventEmitter<IProductList>();


  save(item: IProductList) {
      debugger; // 🔴 BREAKPOINT #2
    console.log('💾 Saving product list:', item);
  }
}




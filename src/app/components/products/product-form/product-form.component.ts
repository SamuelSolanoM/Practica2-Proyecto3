import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ICategory, ICategoryList, IProduct, IProductList } from '../../../interfaces';
import { ProductComponent } from '../../../pages/product/product.component';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ProductComponent
  ],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent {
  @Input() form!: FormGroup;
  @Input() isEdit: boolean = false;
  @Input() category: ICategory[] = [];
  @Input() showCategoryListSelector: boolean = true;
  @Output() callSaveMethod: EventEmitter<IProduct> = new EventEmitter<IProduct>();
}

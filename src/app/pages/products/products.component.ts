import { Component, effect, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { IProduct } from '../../interfaces';
import { ProductFormComponent } from '../../components/products/product-form/product-form.component';
import { ProductsTableComponent } from '../../components/products/products-table/products-table.component';
import { LoaderComponent } from '../../components/loader/loader.component';
import { PaginationComponent } from '../../components/pagination/pagination.component';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute } from '@angular/router';
import { CategoryListService } from '../../services/category-list.service';
import { CategoryService } from '../../services/category.service'; 


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    ProductFormComponent,
    ProductsTableComponent,
    LoaderComponent,
    PaginationComponent,
      ProductsTableComponent  ,
      
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  public productService: ProductService = inject(ProductService);
  public categoryService = inject(CategoryService);        
  public fb: FormBuilder = inject(FormBuilder);
  public areActionsAvailable: boolean = false;
  public authService: AuthService = inject(AuthService);
  public route: ActivatedRoute = inject(ActivatedRoute);
  
  public isEdit: boolean = false;
  
  public form = this.fb.group({
    id: [0],
    name: ['', Validators.required],
    description: [''],
    price: [0],
    cantStock: [0],
    categoryId: [null, Validators.required],         
  });


  constructor() {
    effect(() => {
      console.log('products updated', this.productService.products$());
       console.log('categories updated', this.categoryService.category$());
    });
  }

  ngOnInit() {
    this.productService.getAll();
     this.categoryService.getAll();     
    this.route.data.subscribe( data => {
      this.areActionsAvailable = this.authService.areActionsAvailable(data['authorities'] ? data['authorities'] : []);
      console.log('areActionsAvailable', this.areActionsAvailable);
    });
  }

 save(product: IProduct) {
  if (this.isEdit && product.id) {
    this.productService.update(product);
    this.isEdit = false;
  } else {
    this.productService.save(product);  
  }
  this.form.reset();
}

  edit(product: IProduct) {
    this.isEdit = true;
    this.form.patchValue({
      id: product.id || 0,
      name: product.name || '',
      description: product.description || '',
      price: product.price || 0,
      cantStock: product.cantStock || 0,
      categoryId: (product as any).categoryId ?? null 
    });
  }

  delete(product: IProduct) {
    if (product.id && product.productList?.id) {
      this.productService.delete(product);
    } else if (product.id) {
      this.productService.delete(product);
    }
  }
}

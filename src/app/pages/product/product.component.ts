  import { Component, effect, inject } from '@angular/core';
  import { PaginationComponent } from '../../components/pagination/pagination.component';
  import { LoaderComponent } from '../../components/loader/loader.component';
  import { ProductListComponent } from '../../components/products/product-list/product-list.component';
  import { ProductFormComponent } from '../../components/products/product-form/product-form.component';
  import { ProductsTableComponent } from '../../components/products/products-table/products-table.component';
  import { FormBuilder,FormGroup, Validators } from '@angular/forms';
  import { ICategory, IProductList } from '../../interfaces';
  import { ProductService } from '../../services/product.service';
  import { ProductListFormComponent } from '../../components/products/product-list-form/product-list-form.component';
  import { CategoryService } from '../../services/category.service';
  @Component({
    selector: 'app-product',
    standalone: true,
    imports: [
      PaginationComponent,
      LoaderComponent,
      ProductListComponent,
      ProductFormComponent,
      ProductsTableComponent, 
      ProductListFormComponent 
    ],
    templateUrl: './product.component.html',
    styleUrl: './product.component.scss'
  })
  export class ProductComponent {
    public productService: ProductService = inject(ProductService);
    public categoryService: CategoryService = inject(CategoryService);
    public fb = inject(FormBuilder);

    public categories: ICategory[] = [];

  public form: FormGroup = this.fb.group({
      id: [null as number | null],
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0],
      categoryId: [null, Validators.required],
      cantStock: [null]
      
    })
  constructor() {
    this.categoryService.getAll(); // Carga inicial
    this.productService.getAll();

    // Mantener las categorías sincronizadas con el signal
    effect(() => {
      const categories = this.categoryService.category$(); // Escucha reactiva
      if (categories && categories.length > 0) {
        this.categories = categories;
        console.log(' Categories updated in ProductComponent:', this.categories);
      }
    });
  }

    

    save(item: IProductList) {
      item.id ? this.productService.update(item) : this.productService.save(item);
      this.form.reset();
    }

    delete(item: IProductList) {
      console.log('delete', item);
      this.productService.delete(item);
    }
  }

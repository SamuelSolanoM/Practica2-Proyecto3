import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IProductList } from '../../../interfaces';

@Component({
  selector: 'app-product-list-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-list-form.component.html',
  styleUrl: './product-list-form.component.scss'
})
export class ProductListFormComponent implements OnInit {
  @Input() form!: FormGroup;
  @Output() callSaveMethod = new EventEmitter<IProductList>();

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    // Si el padre no pasó el form, lo inicializamos aquí para evitar undefined
    if (!this.form) {
      this.form = this.fb.group({
        id: [null],
        name: ['', Validators.required],
        description: ['', Validators.required],
      });
    }
  }

  onSave(): void {
      debugger; 
    if (this.form.valid) {
      this.callSaveMethod.emit(this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }
}

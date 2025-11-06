import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ICategoryList } from '../../../interfaces';

@Component({
  selector: 'app-category-list-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-list-form.component.html',
  styleUrl: './category-list-form.component.scss'
})
export class CategoryListFormComponent implements OnInit {
  @Input() form!: FormGroup;
  @Output() callSaveMethod = new EventEmitter<ICategoryList>();

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    if (!this.form) {
      this.form = this.fb.group({
        id: [null],
        name: ['', Validators.required],
        description: ['', Validators.required],
      });
    }
  }

  onSave(): void {
    if (this.form.valid) {
      this.callSaveMethod.emit(this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
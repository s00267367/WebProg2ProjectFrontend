import { Component, inject, signal } from '@angular/core';
import { DishService } from '../../services/dish-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { withLoadState } from '../../../../shared/load-state';
import { DishCard } from '../dish-card/dish-card';
import { RouterLink } from '@angular/router';
import { MatInput } from '@angular/material/input';
import { MatButton, MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatFormField } from '@angular/material/select';
import { MatLabel } from '@angular/material/select';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, switchMap } from 'rxjs';
import { AuthCustomService } from '../../../../core/auth/auth-custom.service';
import { MENU_OPTIONS } from '../../models/dish.model';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-dish-list',
  imports: [DishCard, RouterLink, MatButton, MatIcon, MatSelect, 
    MatFormField, MatLabel, MatOption, FormsModule, MatInput, TitleCasePipe,
    ReactiveFormsModule,  MatSelect, 
    MatOption,],
  templateUrl: './dish-list.html',
  styleUrl: './dish-list.scss',
})
export class DishList {
  private dishService = inject(DishService);
  private formBuilder = inject(FormBuilder);
  readonly auth = inject(AuthCustomService);
  readonly menuOptions = MENU_OPTIONS;

  filterForm = this.formBuilder.nonNullable.group({
    search: ['', [Validators.minLength(1), Validators.maxLength(50)]],
    menu: [''],
    special: [''],
  });

  private filter$ = new BehaviorSubject<{ search?: string; menu?: string; special?: string }>({});

  state = toSignal(
    this.filter$.pipe(
      switchMap(({ search, menu, special }) => withLoadState(this.dishService.getDishes( search, menu, special)))
    ),
    { requireSync: true }
  );

  onSubmit(): void {
    if (this.filterForm.invalid) return;

    const { search, menu, special } = this.filterForm.getRawValue();
      
    this.filter$.next({
      search: search || undefined,
      menu: menu || undefined,
      special: special === '' ? undefined : String(special)
    });
  }
}

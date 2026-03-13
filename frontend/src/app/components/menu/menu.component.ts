import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';
import { MenuItem } from '../../models/menu-item.model';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  private menuItemsSubject = new BehaviorSubject<MenuItem[]>([]);
  public menuItems$ = this.menuItemsSubject.asObservable();

  private selectedCategorySubject = new BehaviorSubject<string>('All');
  public selectedCategory$ = this.selectedCategorySubject.asObservable();

  public categories$: Observable<string[]> = this.menuItems$.pipe(
    map(items => ['All', ...new Set(items.map(i => i.category).filter(c => !!c))])
  );

  public filteredItems$: Observable<MenuItem[]> = combineLatest([
    this.menuItems$,
    this.selectedCategory$
  ]).pipe(
    map(([items, category]) => {
      if (category === 'All') return items;
      return items.filter(i => i.category === category);
    })
  );

  constructor(
    private apiService: ApiService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadMenu();
  }

  loadMenu(): void {
    this.apiService.getMenuItems().subscribe(data => {
      this.menuItemsSubject.next(data || []);
    });
  }

  selectCategory(category: string): void {
    this.selectedCategorySubject.next(category);
  }

  addToCart(item: MenuItem): void {
    this.cartService.addToCart(item);
    // Optional: add a toast notification
    alert(`${item.name} added to order!`);
  }
}

import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private CART_STORAGE = 'cart';

  public products: Product[] = [
    {
      id: 1,
      name: 'Camiseta Básica',
      price: 25000,
      image: 'https://placehold.co/150x150/92c952/ffffff?text=Camiseta',
      description: 'Camiseta de algodón 100%'
    },
    {
      id: 2,
      name: 'Pantalón Jean',
      price: 85000,
      image: 'https://placehold.co/150x150/771796/ffffff?text=Jean',
      description: 'Jean clásico corte recto'
    },
    {
      id: 3,
      name: 'Zapatillas',
      price: 120000,
      image: 'https://placehold.co/150x150/24f355/ffffff?text=Zapatillas',
      description: 'Zapatillas deportivas'
    },
    {
      id: 4,
      name: 'Gorra',
      price: 35000,
      image: 'https://placehold.co/150x150/d32776/ffffff?text=Gorra',
      description: 'Gorra ajustable'
    },
    {
      id: 5,
      name: 'Medias x3',
      price: 15000,
      image: 'https://placehold.co/150x150/f66b97/ffffff?text=Medias',
      description: 'Pack de 3 pares de medias'
    },
    {
      id: 6,
      name: 'Chaqueta',
      price: 180000,
      image: 'https://placehold.co/150x150/56a8c2/ffffff?text=Chaqueta',
      description: 'Chaqueta impermeable'
    }
  ];

  public cartItems: CartItem[] = [];

  constructor() {
    this.loadCart();
  }

  addToCart(product: Product) {
    const existing = this.cartItems.find(
      item => item.product.id === product.id
    );

    if (existing) {
      existing.quantity++;
    } else {
      this.cartItems.push({ product, quantity: 1 });
    }

    this.saveCart();
  }

  removeOne(productId: number) {
    const index = this.cartItems.findIndex(
      item => item.product.id === productId
    );

    if (index === -1) return;

    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity--;
    } else {
      this.cartItems.splice(index, 1);
    }

    this.saveCart();
  }

  removeFromCart(productId: number) {
    this.cartItems = this.cartItems.filter(
      item => item.product.id !== productId
    );
    this.saveCart();
  }

  clearCart() {
    this.cartItems = [];
    this.saveCart();
  }

  getTotalItems(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotalPrice(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity, 0
    );
  }

  getQuantity(productId: number): number {
    const item = this.cartItems.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  }

  private async saveCart() {
    await Preferences.set({
      key: this.CART_STORAGE,
      value: JSON.stringify(this.cartItems)
    });
  }

  private async loadCart() {
    const { value } = await Preferences.get({ key: this.CART_STORAGE });
    this.cartItems = value ? JSON.parse(value) : [];
  }
}
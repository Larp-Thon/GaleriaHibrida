import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CartService, Product } from '../services/cart';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
  ,standalone: true,
  imports: [IonicModule]
})
export class Tab2Page {

  constructor(
    public cartService: CartService,
    private toastController: ToastController
  ) {}

  async addToCart(product: Product) {
    this.cartService.addToCart(product);

    const toast = await this.toastController.create({
      message: `${product.name} agregado al carrito`,
      duration: 1500,
      position: 'bottom',
      color: 'success',
      icon: 'cart'
    });
    await toast.present();
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  }
}
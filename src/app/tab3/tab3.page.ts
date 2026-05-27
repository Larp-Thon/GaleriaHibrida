import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CartService, CartItem } from '../services/cart';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
  ,standalone: true,
  imports: [IonicModule]
})
export class Tab3Page {

  constructor(
    public cartService: CartService,
    private alertController: AlertController
  ) {}

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  }

  async confirmClear() {
    const alert = await this.alertController.create({
      header: 'Vaciar carrito',
      message: '¿Estás seguro de que quieres eliminar todos los productos?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Vaciar',
          role: 'destructive',
          handler: () => this.cartService.clearCart()
        }
      ]
    });
    await alert.present();
  }

  async confirmPurchase() {
    const alert = await this.alertController.create({
      header: '¡Compra exitosa!',
      message: `Tu pedido por ${this.formatPrice(this.cartService.getTotalPrice())} ha sido registrado.`,
      buttons: [{
        text: 'Aceptar',
        handler: () => this.cartService.clearCart()
      }]
    });
    await alert.present();
  }
}
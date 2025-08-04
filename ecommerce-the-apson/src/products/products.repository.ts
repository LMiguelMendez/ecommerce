import { Injectable } from '@nestjs/common';

export interface Products {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: boolean;
  imgUrl: string;
}

@Injectable()
export class ProductsRepository {
  products: Products[] = [
    {
      id: 1,
      name: 'Laptop Pro',
      description: 'Laptop de alto rendimiento con 16GB RAM y SSD 512GB',
      price: 1200.99,
      stock: true,
      imgUrl: 'https://ejemplo.com/imgs/laptop.jpg',
    },
    {
      id: 2,
      name: 'Smartphone X',
      description: 'Pantalla AMOLED de 6.5 pulgadas y cámara triple',
      price: 799.5,
      stock: true,
      imgUrl: 'https://ejemplo.com/imgs/phone.jpg',
    },
    {
      id: 3,
      name: 'Auriculares Bluetooth',
      description: 'Cancelación de ruido y 20h de batería',
      price: 149.99,
      stock: false,
      imgUrl: 'https://ejemplo.com/imgs/headphones.jpg',
    },
    {
      id: 4,
      name: 'Teclado Mecánico',
      description: 'Switches Cherry MX y retroiluminación RGB',
      price: 89.0,
      stock: true,
      imgUrl: 'https://ejemplo.com/imgs/keyboard.jpg',
    },
    {
      id: 5,
      name: 'Monitor 4K',
      description: 'Pantalla de 27 pulgadas con resolución 3840x2160',
      price: 450.75,
      stock: true,
      imgUrl: 'https://ejemplo.com/imgs/monitor.jpg',
    },
  ];

  getProducts(): Products[] {
    return this.products;
  }
}

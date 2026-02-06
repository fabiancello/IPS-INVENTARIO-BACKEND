import { Controller, Get } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller("Productos")
export class ProductosController {
  constructor(private readonly appService: ProductosService) {}

  @Get("Producto")
  getHello(): string {
    return this.appService.getHello();
  }
}

import { Module } from '@nestjs/common';
import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';

@Module({
  imports: [],
  controllers: [ProductosController],
  providers: [ProductosService],
})
export class ProductosModule {}

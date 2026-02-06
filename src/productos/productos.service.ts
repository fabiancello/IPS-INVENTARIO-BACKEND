import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductosService {
  getHello(): string {
    
    return "{name=acetaminofen, stock=23, lote=5}";}
}
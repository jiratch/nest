import { Controller, Get } from '@nestjs/common';
import { CafeProduct, ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @Get()
  findAll(): Promise<CafeProduct[]> {
    return this.productsService.findAll();
  }


}

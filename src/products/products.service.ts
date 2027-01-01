import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';

export interface CafeProduct {

    id: string;

  category_id: string;

  option_id: number;

  name: string;
  image: string;

  price: number;
  disabled_type: string[];
}

@Injectable()
export class ProductsService {
  constructor(private readonly supabase: SupabaseService) { }

  async findAll(): Promise<CafeProduct[]> {
    const { data, error } = await this.supabase
      .getClient()
      .from('cafe_products')
      .select('*')

    if (error) {
      throw new InternalServerErrorException(error.message);
    }

    return data ?? [];
  }


}

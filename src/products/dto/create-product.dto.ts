import { IsArray, IsNotEmpty, IsString } from "class-validator/types/decorator/decorators.js";

export class CreateProductDto {

    @IsNotEmpty()
    id: string;
    @IsNotEmpty()
    category_id: string;
    @IsNotEmpty()
    option_id: number;
    @IsNotEmpty()
    name: string;
    @IsString()
    image: string;
    @IsNotEmpty()
    price: number;
    @IsArray()
    @IsString({ each: true })
    disabled_type: string[];
}

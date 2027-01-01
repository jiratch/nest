import { PartialType } from '@nestjs/mapped-types';
import { RegisterDTO } from './register.dto.js';

export class UpdateUserDto extends PartialType(RegisterDTO) {}

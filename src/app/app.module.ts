import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from '../lib/users/users.module.js';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { mysqlConfig } from '../config/mysql.config.js';
import supabaseConfig from '../config/supabase.config.js';
import { envValidationSchema } from '../config/env.validation.js';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { AuthModule } from '../lib/auth/auth.module.js';
import { ProductsModule } from '../products/products.module.js';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    UsersModule,
    TypeOrmModule.forRootAsync(mysqlConfig),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'src/config/.env',
      cache: true,
      load: [supabaseConfig],
      validationSchema: envValidationSchema,
    }),
    SupabaseModule,
    UsersModule, AuthModule, ProductsModule,
    MongooseModule.forRoot(`mongodb://localhost:27017`, {
      user: 'root',
      pass: 'example',
      dbName: 'beltmongo',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

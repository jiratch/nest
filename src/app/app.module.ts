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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

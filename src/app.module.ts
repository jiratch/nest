import { Module } from '@nestjs/common';

import { AuthModule } from './lib/auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';

import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './lib/users/users.module.js';
import { AppController } from './app/app.controller.js';
import { AppService } from './app/app.service.js';



@Module({
  imports: [
 
     // เพิ่มไว้สำหรับการอ่าน config ผ่าน .env
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'src/config/.env',
    }),
    // จะอ่านจาก dotenv หรือ fix code ก็ได้ (สำหรับตัวอย่างนี้)
    MongooseModule.forRoot(`mongodb://localhost:27017`, {
      user: 'root', 
      pass: 'example',
      dbName: 'beltmongo',
    }),
    UsersModule, AuthModule],
  controllers: [AppController],
  providers: [AppService , 

],
})
export class AppModule {}

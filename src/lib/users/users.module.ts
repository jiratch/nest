import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema.js';
import { JwtStrategy } from '../auth/strategies/jwt.strategy.js';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
        ThrottlerModule.forRoot({
          throttlers: [
            {
              ttl: 10000,
              limit: 2,
            },
          ],
        }),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
  ],
  controllers: [UsersController],
  providers: [
    UsersService,JwtStrategy],
  exports: [ 

    UsersService , MongooseModule]
})
export class UsersModule {}

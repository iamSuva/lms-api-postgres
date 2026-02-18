import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { JwtConfigModule } from './jwt-config.module';

@Module({
  imports: [UsersModule, JwtConfigModule],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}

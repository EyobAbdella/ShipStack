import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { auth } from './lib/auth';
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [BetterAuthModule.forRoot({ auth }), AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

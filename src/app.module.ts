import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FlavorModule } from './flavor/flavor.module';

@Module({
  imports: [FlavorModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { FbrService } from './fbr.service';
import { FbrController } from './fbr.controller';

@Module({
  providers: [FbrService],
  controllers: [FbrController],
  exports: [FbrService],
})
export class FbrModule {}

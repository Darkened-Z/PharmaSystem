import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { DrugSyncService } from './drug-sync.service';
import { DrugSyncController } from './drug-sync.controller';

@Module({
  imports: [PrismaModule],
  providers: [DrugSyncService],
  controllers: [DrugSyncController],
  exports: [DrugSyncService],
})
export class DrugSyncModule {}

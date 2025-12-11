import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttributeFilter, DataFile, DataFolder, FileAttribute } from './model';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST,
      port: parseInt(process.env.DATABASE_PORT || '', 10),
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      entities: [DataFolder, DataFile, FileAttribute, AttributeFilter],
      synchronize: true,
      logging: true,
      logger: 'advanced-console',
    }),
    TypeOrmModule.forFeature([DataFolder, DataFile, FileAttribute, AttributeFilter]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

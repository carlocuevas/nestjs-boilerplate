import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { UsersModule } from './modules/users/users.module';

const nodeEnv = process.env.NODE_ENV ?? 'development';

const envFilePath = process.env.ENV_FILE_PATH ?? (nodeEnv === 'test' ? '.env.test' : '.env');

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath,
      ignoreEnvFile: false,
    }),
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

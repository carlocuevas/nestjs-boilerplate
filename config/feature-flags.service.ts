import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class FeatureFlagsService {
  constructor(private readonly configService: ConfigService) {}

  isUserRegistrationEnabled(): boolean {
    return this.configService.get<boolean>('FEATURE_USER_REGISTRATION', false);
  }

  isUserDeletionEnabled(): boolean {
    return this.configService.get<boolean>('FEATURE_USER_DELETION', false);
  }

  areTransactionsEnabled(): boolean {
    return this.configService.get<boolean>('FEATURE_TRANSACTIONS', false);
  }

  areNotificationsEnabled(): boolean {
    return this.configService.get<boolean>('FEATURE_NOTIFICATIONS', false);
  }
}

import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { InjectConnection as InjectMongoConnection } from '@nestjs/mongoose';
import { DataSource } from 'typeorm';
import { Connection as MongoConnection } from 'mongoose';
import { RedisService } from '@common/redis/redis.service';

@Injectable()
export class HealthService {
  constructor(
    @InjectDataSource() private readonly postgresConnection: DataSource,
    @InjectMongoConnection() private readonly mongoConnection: MongoConnection,
    private readonly redisService: RedisService,
  ) {}

  async check() {
    const startTime = Date.now();

    const [postgresStatus, mongoStatus, redisStatus] = await Promise.allSettled([
      this.checkPostgres(),
      this.checkMongo(),
      this.checkRedis(),
    ]);

    const services = {
      postgres: this.getServiceStatus(postgresStatus),
      mongodb: this.getServiceStatus(mongoStatus),
      redis: this.getServiceStatus(redisStatus),
    };

    const allHealthy = Object.values(services).every((s) => s.status === 'healthy');

    return {
      status: allHealthy ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      responseTime: Date.now() - startTime,
      services,
      environment: process.env.NODE_ENV || 'development',
    };
  }

  private async checkPostgres() {
    if (!this.postgresConnection.isInitialized) {
      return { status: 'unhealthy', message: 'Not initialized' };
    }
    const start = Date.now();
    await this.postgresConnection.query('SELECT 1');
    return { status: 'healthy', responseTime: Date.now() - start };
  }

  private async checkMongo() {
    if (this.mongoConnection.readyState !== 1) {
      return { status: 'unhealthy', message: 'Not connected' };
    }
    const start = Date.now();
    await this.mongoConnection.db?.admin().ping();
    return { status: 'healthy', responseTime: Date.now() - start };
  }

  private async checkRedis() {
    const start = Date.now();
    const result = await this.redisService.ping();
    if (result === 'PONG') {
      return { status: 'healthy', responseTime: Date.now() - start };
    }
    return { status: 'unhealthy', message: 'Ping failed' };
  }

  private getServiceStatus(result: PromiseSettledResult<any>) {
    if (result.status === 'fulfilled') return result.value;
    return { status: 'unhealthy', message: result.reason?.message || 'Unknown error' };
  }
}

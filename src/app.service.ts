import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class AppService {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  getHello(){
    return {message: 'Hello World!'};
  }

  async checkDatabaseConnection(): Promise<{ status: string; connected: boolean }> {
    try {
      const isConnected = this.dataSource.isInitialized;
      if (isConnected) {
        await this.dataSource.query('SELECT 1');
        return { status: 'Database connected successfully', connected: true };
      }
      return { status: 'Database not initialized', connected: false };
    } catch (error) {
      return { 
        status: `Database connection failed: ${error.message}`, 
        connected: false 
      };
    }
  }
}

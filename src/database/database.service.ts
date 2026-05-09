import { Injectable, OnModuleInit } from '@nestjs/common';4
import { PrismaClient } from '@prisma/client';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit{
    async onModuleInit(){
        await this.$connect()
    }
}

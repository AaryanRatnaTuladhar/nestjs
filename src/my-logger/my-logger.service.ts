import { Injectable, ConsoleLogger } from '@nestjs/common';
import * as fs from 'fs';
import { promises as fsPromises } from 'fs';
import * as path from 'path';

@Injectable()
export class MyLoggerService extends ConsoleLogger {

    async logToFile(entry: string) {

        const formattedEntry = `${Intl.DateTimeFormat('en-US', {
            dateStyle: 'short',
            timeStyle: 'short',
            timeZone: 'UTC',
        }).format(new Date())}\t${entry}\n`;

        // PROJECT ROOT /logs
        const logsDir = path.join(process.cwd(), 'logs');

        // PROJECT ROOT /logs/myLogFile.log
        const logFilePath = path.join(logsDir, 'myLogFile.log');

        try {

            // Create logs directory if it doesn't exist
            if (!fs.existsSync(logsDir)) {
                await fsPromises.mkdir(logsDir, { recursive: true });
            }

            // Append log entry
            await fsPromises.appendFile(logFilePath, formattedEntry);

        } catch (e) {
            if (e instanceof Error) {
                console.error(e.message);
            }
        }
    }

    log(message: any, context?: string) {
        const entry = `${context ?? 'LOG'}\t${message}`;
        this.logToFile(entry);
        super.log(message, context);
    }

    error(message: any, stackOrContext?: string) {
        const entry = `${stackOrContext ?? 'ERROR'}\t${message}`;
        this.logToFile(entry);
        super.error(message, stackOrContext);
    }
}
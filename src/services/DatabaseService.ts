// import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

// // Enable promise mode for SQLite
// SQLite.enablePromise(true);

// // --- Interfaces ---
// export interface ScheduleData {
//   platforms: string;
//   recipient: string;
//   message: string;
//   schedule_type: 'daily' | 'weekly';
//   days: string | null;
//   time: string;
//   status?: string;
// }

// export interface LogData {
//   schedule_id: number;
//   platform: string;
//   recipient: string;
//   message: string;
//   status: string;
// }

// export interface Schedule {
//   id: number;
//   platforms: string;
//   recipient: string;
//   message: string;
//   schedule_type: string;
//   days: string | null;
//   time: string;
//   status: string;
//   created_at: string;
// }

// // --- Database Service Class ---
// class DatabaseService {
//   private db: SQLiteDatabase | null = null;

//   async init(): Promise<SQLiteDatabase> {
//     if (this.db) return this.db;

//     try {
//       this.db = await SQLite.openDatabase({
//         name: 'automessenger.db',
//         location: 'default',
//       });
//       console.log('Database opened');
//       await this.createTables();
//       return this.db;
//     } catch (error) {
//       console.error('Database error:', error);
//       throw error;
//     }
//   }

//   private async createTables(): Promise<void> {
//     const createScheduleTable = `
//       CREATE TABLE IF NOT EXISTS scheduled_messages (
//         id INTEGER PRIMARY KEY AUTOINCREMENT,
//         platforms TEXT NOT NULL,
//         recipient TEXT NOT NULL,
//         message TEXT NOT NULL,
//         schedule_type TEXT NOT NULL,
//         days TEXT,
//         time TEXT NOT NULL,
//         status TEXT DEFAULT 'pending',
//         created_at DATETIME DEFAULT CURRENT_TIMESTAMP
//       );
//     `;

//     const createLogsTable = `
//       CREATE TABLE IF NOT EXISTS message_logs (
//         id INTEGER PRIMARY KEY AUTOINCREMENT,
//         schedule_id INTEGER,
//         platform TEXT NOT NULL,
//         recipient TEXT NOT NULL,
//         message TEXT NOT NULL,
//         status TEXT NOT NULL,
//         sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (schedule_id) REFERENCES scheduled_messages (id)
//       );
//     `;

//     await this.db?.executeSql(createScheduleTable);
//     await this.db?.executeSql(createLogsTable);
//   }

//   async createSchedule(data: ScheduleData): Promise<void> {
//     const db = await this.init();

//     const query = `
//       INSERT INTO scheduled_messages 
//       (platforms, recipient, message, schedule_type, days, time, status)
//       VALUES (?, ?, ?, ?, ?, ?, ?)
//     `;

//     const values = [
//       data.platforms,
//       data.recipient,
//       data.message,
//       data.schedule_type,
//       data.days,
//       data.time,
//       data.status ?? 'pending',
//     ];

//     await db.executeSql(query, values);
//   }

//   async getTodaySchedules(): Promise<Schedule[]> {
//     const db = await this.init();
//     const dayName = new Date().toLocaleDateString('en', { weekday: 'short' });

//     const query = `
//       SELECT * FROM scheduled_messages 
//       WHERE schedule_type = 'daily' 
//       OR (schedule_type = 'weekly' AND days LIKE ?)
//       ORDER BY time ASC
//     `;

//     const [results] = await db.executeSql(query, [`%${dayName}%`]);

//     const schedules: Schedule[] = [];
//     const rows = results.rows;

//     for (let i = 0; i < rows.length; i++) {
//       schedules.push(rows.item(i));
//     }

//     return schedules;
//   }

//   async getAllSchedules(): Promise<Schedule[]> {
//     const db = await this.init();

//     const [results] = await db.executeSql(
//       'SELECT * FROM scheduled_messages ORDER BY created_at DESC'
//     );

//     const schedules: Schedule[] = [];
//     const rows = results.rows;

//     for (let i = 0; i < rows.length; i++) {
//       schedules.push(rows.item(i));
//     }

//     return schedules;
//   }

//   async updateScheduleStatus(id: number, status: string): Promise<void> {
//     const db = await this.init();

//     const query = `UPDATE scheduled_messages SET status = ? WHERE id = ?`;
//     await db.executeSql(query, [status, id]);
//   }

//   async logMessage(data: LogData): Promise<void> {
//     const db = await this.init();

//     const query = `
//       INSERT INTO message_logs 
//       (schedule_id, platform, recipient, message, status)
//       VALUES (?, ?, ?, ?, ?)
//     `;

//     await db.executeSql(query, [
//       data.schedule_id,
//       data.platform,
//       data.recipient,
//       data.message,
//       data.status,
//     ]);
//   }
// }

// export default new DatabaseService();


//// running main vesrion end


// // src/services/DatabaseService.ts
// import SQLite from 'react-native-sqlite-storage';
// import { ScheduledMessage, MessageLog } from '../types';
// import { DB_CONFIG } from '../utils/constants';
// import { logger } from '../utils/logger';

// class DatabaseService {
//   private db: SQLite.SQLiteDatabase | null = null;

//   private onDatabaseOpen = () => {
//     logger.info('Database opened successfully');
//   };

//   private onDatabaseError = (error: any) => {
//     logger.error('Database open error:', error);
//   };

//   async init(): Promise<SQLite.SQLiteDatabase> {
//     if (this.db) return this.db;
    
//     try {
//       this.db = await SQLite.openDatabase(
//         {
//           name: DB_CONFIG.name,
//           location: 'default',
//         },
//         this.onDatabaseOpen,
//         this.onDatabaseError
//       );
      
//       await this.createTables();
//       logger.info('Database initialized successfully');
//       return this.db;
//     } catch (error) {
//       logger.error('Error scheduling message:', error);
//       throw error;
//     }
//   }

//   private async createTables(): Promise<void> {
//     if (!this.db) return;

//     const createScheduleTable = `
//       CREATE TABLE IF NOT EXISTS scheduled_messages (
//         id INTEGER PRIMARY KEY AUTOINCREMENT,
//         platforms TEXT NOT NULL,
//         recipient TEXT NOT NULL,
//         message TEXT NOT NULL,
//         schedule_type TEXT NOT NULL,
//         days TEXT,
//         time TEXT NOT NULL,
//         status TEXT DEFAULT 'pending',
//         created_at DATETIME DEFAULT CURRENT_TIMESTAMP
//       );
//     `;

//     const createLogsTable = `
//       CREATE TABLE IF NOT EXISTS message_logs (
//         id INTEGER PRIMARY KEY AUTOINCREMENT,
//         schedule_id INTEGER,
//         platform TEXT NOT NULL,
//         recipient TEXT NOT NULL,
//         message TEXT NOT NULL,
//         status TEXT NOT NULL,
//         sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
//         FOREIGN KEY (schedule_id) REFERENCES scheduled_messages (id)
//       );
//     `;

//     await this.db.executeSql(createScheduleTable);
//     await this.db.executeSql(createLogsTable);
//   }
// }


// export default new DatabaseService();


// src/services/DatabaseService.ts
import SQLite, { SQLiteDatabase } from 'react-native-sqlite-storage';

// Enable promise-based API
SQLite.enablePromise(true);

// --- Interfaces ---
export interface ScheduleData {
  platforms: string[];
  recipient: string;
  message: string;
  schedule_type: 'once' | 'daily' | 'weekly' | 'custom';
  days?: string[];
  time: string;
  start_date?: string;
  end_date?: string;
  status: 'pending' | 'sent' | 'failed' | 'cancelled';
  created_at?: string;
  updated_at?: string;
  last_sent?: string;
}

export interface LogData {
  schedule_id: number;
  platform: string;
  recipient: string;
  message: string;
  status: string;
  error_message?: string | null;
}

export interface Schedule {
  id: number;
  platforms: string;
  recipient: string;
  message: string;
  schedule_type: string;
  days?:  string[];
  time: string;
  start_date?: string | null;
  end_date?: string | null;
  status: string;
  created_at: string;
  updated_at?: string;
  last_sent?: string;
}

// --- Database Service Class ---
class DatabaseService {
  private db: SQLiteDatabase | null = null;

  async init(): Promise<SQLiteDatabase> {
    if (this.db) return this.db;

    try {
      this.db = await SQLite.openDatabase({
        name: 'automessenger.db',
        location: 'default',
      });

      console.log('Database opened');
      await this.createTables();
      return this.db;
    } catch (error) {
      console.error('Database error:', error);
      throw error;
    }
  }

  private async createTables(): Promise<void> {
    const createScheduleTable = `
      CREATE TABLE IF NOT EXISTS scheduled_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        platforms TEXT NOT NULL,
        recipient TEXT NOT NULL,
        message TEXT NOT NULL,
        schedule_type TEXT NOT NULL,
        days TEXT,
        time TEXT NOT NULL,
        start_date DATE,
        end_date DATE,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_sent DATETIME
      );
    `;

    const createLogsTable = `
      CREATE TABLE IF NOT EXISTS message_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        schedule_id INTEGER,
        platform TEXT NOT NULL,
        recipient TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL,
        error_message TEXT,
        sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (schedule_id) REFERENCES scheduled_messages (id)
      );
    `;

    await this.db?.executeSql(createScheduleTable);
    await this.db?.executeSql(createLogsTable);
  }

  async createSchedule(data: ScheduleData): Promise<void> {
    const db = await this.init();

    const query = `
      INSERT INTO scheduled_messages 
      (platforms, recipient, message, schedule_type, days, time, start_date, end_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      data.platforms,
      data.recipient,
      data.message,
      data.schedule_type,
      data.days,
      data.time,
      data.start_date ?? null,
      data.end_date ?? null,
      data.status ?? 'pending',
    ];

    await db.executeSql(query, values);
  }

  async getTodaySchedules(): Promise<Schedule[]> {
    const db = await this.init();
    const today = new Date();
    const dayName = today.toLocaleDateString('en', { weekday: 'short' }).toLowerCase();

    const query = `
      SELECT * FROM scheduled_messages 
      WHERE status = 'pending' AND (
        schedule_type = 'daily'
        OR (schedule_type = 'weekly' AND days LIKE ?)
        OR (schedule_type = 'once' AND DATE(start_date) = DATE('now'))
      )
      ORDER BY time ASC
    `;

    const [results] = await db.executeSql(query, [`%${dayName}%`]);

    const schedules: Schedule[] = [];
    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) {
      schedules.push(rows.item(i));
    }

    return schedules;
  }

  async getAllSchedules(status?: string): Promise<Schedule[]> {
    const db = await this.init();

    let query = 'SELECT * FROM scheduled_messages';
    const params: any[] = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    const [results] = await db.executeSql(query, params);
    const schedules: Schedule[] = [];

    const rows = results.rows;
    for (let i = 0; i < rows.length; i++) {
      schedules.push(rows.item(i));
    }

    return schedules;
  }

  async updateScheduleStatus(id: number, status: string, lastSent?: string): Promise<void> {
    const db = await this.init();

    let query = `UPDATE scheduled_messages SET status = ?, updated_at = CURRENT_TIMESTAMP`;
    const params: (string | number)[] = [status];

    if (lastSent) {
      query += ', last_sent = ?';
      params.push(lastSent);
    }

    query += ' WHERE id = ?';
    params.push(id);

    await db.executeSql(query, params);
  }

  async deleteSchedule(id: number): Promise<void> {
    const db = await this.init();

    await db.executeSql('DELETE FROM message_logs WHERE schedule_id = ?', [id]);
    await db.executeSql('DELETE FROM scheduled_messages WHERE id = ?', [id]);
  }

  async logMessage(data: LogData): Promise<void> {
    const db = await this.init();

    const query = `
      INSERT INTO message_logs 
      (schedule_id, platform, recipient, message, status, error_message)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    await db.executeSql(query, [
      data.schedule_id,
      data.platform,
      data.recipient,
      data.message,
      data.status,
      data.error_message ?? null,
    ]);
  }

  async getMessageLogs(scheduleId?: number): Promise<any[]> {
    const db = await this.init();

    let query = 'SELECT * FROM message_logs';
    const params: number[] = [];

    if (scheduleId) {
      query += ' WHERE schedule_id = ?';
      params.push(scheduleId);
    }

    query += ' ORDER BY sent_at DESC';

    const [results] = await db.executeSql(query, params);
    const logs: any[] = [];

    for (let i = 0; i < results.rows.length; i++) {
      logs.push(results.rows.item(i));
    }

    return logs;
  }
  
//   async getSchedules(status ?: string): Promise < ScheduledMessage[] > {
//   await this.init();

//   let query = 'SELECT * FROM scheduled_messages';
//   const params: string[] = [];

//   if(status) {
//     query += ' WHERE status = ?';
//     params.push(status);
//   }
    
//     query += ' ORDER BY created_at DESC';

//   try {
//     if(!this.db) throw new Error('Database not initialized');

//     const [results] = await this.db.executeSql(query, params);
//     const schedules: ScheduledMessage[] = [];

//     for(let i = 0; i <results.rows.length; i++) {
//   const row = results.rows.item(i);
//   schedules.push({
//     ...row,
//     platforms: JSON.parse(row.platforms),
//     days: row.days ? JSON.parse(row.days) : null,
//   });
// }

// return schedules;
//     } catch (error) {
//   logger.error('Error fetching schedules:', error);
//   throw error;
// }
//   }


}

export default new DatabaseService();

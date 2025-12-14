import { connectDatabase } from './database';

export const initDatabase = async (): Promise<void> => {
  try {
    await connectDatabase();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

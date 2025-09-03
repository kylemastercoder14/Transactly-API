import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function connectToDatabase() {
  try {
    await prisma.$connect();
    console.log('Connected to Neon PostgreSQL');
  } catch (err) {
    console.error('Failed to connect:', err);
  }
}

export async function disconnectFromDatabase() {
  try {
    await prisma.$disconnect();
    console.log('Disconnected from Neon PostgreSQL');
  } catch (err) {
    console.error('Failed to disconnect:', err);
  }
}

declare global {
  var prisma: PrismaClient | undefined;
}

const db = globalThis.prisma || new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalThis.prisma = db;

export default db;

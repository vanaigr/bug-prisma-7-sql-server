/**
 * Demonstrates the socketTimeout bug in Prisma 7 for SQL Server
 *
 * Run the test with timeout set to 1
 *    node socket-timeout-demo.js 1
 *
 * Expected behavior: Query should complete
 * Actual behavior: Query fails immediately. Error message mentions 1ms.
 *
 *
 * Run the test with timeout set to 1000
 *    node socket-timeout-demo.js 1000
 *
 * Query completes
 */

import { PrismaMssql } from '@prisma/adapter-mssql';
import { PrismaClient } from '@prisma/client'

const databaseUrl = 'sqlserver://localhost;database=master;user=sa;password=SQLServer2022;trustServerCertificate=true;socketTimeout=' + process.argv[2]

const prisma = new PrismaClient({
    adapter: new PrismaMssql(databaseUrl),
  log: ['query', 'info', 'warn', 'error'],
})

await prisma.$connect()

await prisma.$queryRaw`SELECT top 1 name, database_id, create_date FROM sys.databases`
console.log('query completed')

await prisma.$disconnect()

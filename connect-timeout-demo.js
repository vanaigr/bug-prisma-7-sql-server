/**
 * Demonstrates the connectTimeout bug in Prisma 7 for SQL Server
 *
 * Run the test with timeout set to 1
 *    node connect-timeout-demo.js 1
 *
 * Expected behavior: Connection should succeed
 * Actual behavior: Connection fails immediately. Error message mentions 1ms.
 *
 *
 * Run the test with timeout set to 1000
 *    node connect-timeout-demo.js 1000
 *
 * Connection succedes
 *
 */

import { PrismaMssql } from '@prisma/adapter-mssql';
import { PrismaClient } from '@prisma/client'

const databaseUrl = 'sqlserver://localhost;database=master;user=sa;password=SQLServer2022;trustServerCertificate=true;connectTimeout=' + process.argv[2]

const prisma = new PrismaClient({
    adapter: new PrismaMssql(databaseUrl),
  log: ['query', 'info', 'warn', 'error'],
})

await prisma.$connect()
console.log('connected')

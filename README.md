This repository demonstrates a bug in Prisma 7 for SQL Server where `connectTimeout` and `socketTimeout` parameters are documented as being in seconds but actually use milliseconds.

Documentation:
https://www.prisma.io/docs/orm/overview/databases/sql-server

![](https://gist.github.com/user-attachments/assets/c25e50f5-db98-4b3d-95dd-2b0237e2d485)

# Project setup

```
npm install
npx prisma generate
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=SQLServer2022" -p 1433:1433 -d mcr.microsoft.com/mssql/server:2022-latest
```

# Testing

See [./connect-timeout-demo.js](./connect-timeout-demo.js) and [./socket-timeout-demo.js](./socket-timeout-demo.js) for run instructions.

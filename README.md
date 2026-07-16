# Node Express PostgreSQL Docker API

This project runs three containers and uses TypeORM in the API:

- PostgreSQL database
- Node/Express API with TypeORM
- pgAdmin database GUI

## Start

```bash
docker compose up --build
```

## API

- API: http://localhost:3000
- Health check: http://localhost:3000/health
- Get database data: http://localhost:3000/products

Create a product:

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB Cable","price":9.99}'
```

## pgAdmin

- URL: http://localhost:8080
- Email: `admin@example.com`
- Password: `admin`

Register a server in pgAdmin:

- Host name/address: `db`
- Port: `5432`
- Maintenance database: `appdb`
- Username: `postgres`
- Password: `postgres`
# nodeExpressPosgresDocker

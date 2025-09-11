# Payment System

Payment processing system with Libernetix integration.

## Running with Docker Compose

### Prerequisites
- Docker
- Docker Compose

### Quick Start

1. **Create `.env` file in `docker-compose/` folder:**
```bash
cp docker-compose/.env.example docker-compose/.env
```

2. **Configure environment variables in `.env`:**
```env
# Backend
NODE_ENV=development
PORT=3001
API_PREFIX=/api
GATE_API_URL=your_gate_api_url
GATE_API_KEY=your_gate_api_key
GATE_S2S_TOKEN=your_s2s_token
GATE_BRAND_ID=your_brand_id

# Frontend
REACT_APP_PAYMENT_API_URL=http://localhost:3001/api
REACT_APP_PAYMENT_API_VERSION=v1
REACT_APP_SUCCESS_REDIRECT=http://localhost:3000/success
REACT_APP_FAILURE_REDIRECT=http://localhost:3000/failure
```

3. **Start the application:**
```bash
cd docker-compose
docker-compose up --build
```

### Application Access

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api
- **API Documentation:** http://localhost:3001/api/docs

### Stop

```bash
docker-compose down
```

### Useful Commands

```bash
# Run in background
docker-compose up -d

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose up --build --force-recreate
```

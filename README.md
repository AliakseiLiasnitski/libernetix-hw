# Payment System

Payment processing system with Libernetix integration and 3D Secure support.

## Features

- **Payment Intent Creation** - Create payment intents with product details
- **3D Secure Integration** - Full 3DS authentication flow
- **Payment Processing** - Secure payment processing via Libernetix
- **3DS Callback Handling** - Automatic handling of 3DS callbacks from banks
- **Modern UI** - React-based frontend with Tailwind CSS

## Architecture

- **Frontend:** React + TypeScript + Tailwind CSS
- **Backend:** NestJS + TypeScript
- **Reverse Proxy:** Nginx with SSL termination
- **3DS Callback:** Dedicated endpoint for bank callbacks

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
API_PREFIX=api/v1
GATE_API_URL=your_gate_api_url
GATE_API_KEY=your_gate_api_key
GATE_S2S_TOKEN=your_s2s_token
GATE_BRAND_ID=your_brand_id

# Frontend
REACT_APP_PAYMENT_API_URL=https://localhost
REACT_APP_PAYMENT_API_VERSION=v1
REACT_APP_SUCCESS_REDIRECT=https://localhost/success
REACT_APP_FAILURE_REDIRECT=https://localhost/failure
```

3. **Start the application:**
```bash
cd docker-compose
docker-compose up --build
```

### Application Access

- **Frontend:** https://localhost (HTTP redirects to HTTPS)
- **Backend API:** https://localhost/api/v1
- **API Documentation:** https://localhost/api/v1/docs
- **3DS Callback:** https://localhost/intent/3ds-callback

## API Endpoints

### Payment Intent
- `POST /api/v1/intent` - Create payment intent
- `GET /api/v1/intent/:id` - Get payment intent details
- `POST /api/v1/intent/execute` - Execute payment

### 3DS Callback
- `POST /intent/3ds-callback` - Handle 3DS callback from bank

## 3D Secure Flow

1. **Create Intent** - User creates payment intent with products
2. **Payment Form** - User enters card details
3. **3DS Check** - System checks if card requires 3DS authentication
4. **Bank Redirect** - If 3DS required, user is redirected to bank's ACS
5. **3DS Callback** - Bank sends callback with authentication result
6. **Payment Completion** - System processes final payment status

## Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=3001
API_PREFIX=api/v1
GATE_API_URL=your_gate_api_url
GATE_API_KEY=your_gate_api_key
GATE_S2S_TOKEN=your_s2s_token
GATE_BRAND_ID=your_brand_id
```

### Frontend (.env)
```env
REACT_APP_PAYMENT_API_URL=https://localhost
REACT_APP_PAYMENT_API_VERSION=v1
REACT_APP_SUCCESS_REDIRECT=https://localhost/success
REACT_APP_FAILURE_REDIRECT=https://localhost/failure
```

### Stop

```bash
docker-compose down
```

## Troubleshooting

### Common Issues

1. **SSL Certificate Errors**
   - Browser may show security warnings for self-signed certificates
   - Click "Advanced" → "Proceed to localhost" to continue

2. **3DS Callback Not Working**
   - Check that Nginx is running: `docker ps`
   - Verify callback URL is accessible from bank's network
   - Check backend logs: `docker logs docker-compose-backend-1`

3. **Frontend Not Loading**
   - Ensure all containers are running: `docker ps`
   - Check frontend logs: `docker logs docker-compose-frontend-1`

### Useful Commands

```bash
# Run in background
docker-compose up -d

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose up --build --force-recreate

# Check container status
docker ps

# View specific container logs
docker logs <container_name>

# Restart specific service
docker-compose restart <service_name>

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

## Development

### Project Structure
```
├── backend/                 # NestJS backend
│   ├── src/
│   │   ├── intent/         # Payment intent logic
│   │   ├── gate/           # Libernetix integration
│   │   └── app-config/     # Configuration
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── contexts/       # React contexts
└── docker-compose/         # Docker configuration
    ├── nginx/              # Nginx configuration
    └── docker-compose.yml  # Service definitions
```

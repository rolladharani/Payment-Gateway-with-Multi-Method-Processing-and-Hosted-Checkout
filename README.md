
# Payment Gateway System (Razorpay-like)

## Project Description
This project is a simplified **payment gateway** similar to Razorpay or Stripe.
It allows merchants to create payment orders via secure APIs and customers to
complete payments using a hosted checkout page.

The system demonstrates:
- API authentication using API Key & Secret
- Order and payment lifecycle management
- UPI and Card payment validation
- Merchant dashboard with transaction tracking
- Fully Dockerized deployment

---

##  Tech Stack
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Merchant Dashboard:** React
- **Checkout Page:** React
- **Deployment:** Docker & Docker Compose

---

##  How to Run the Project

### Prerequisites
- Docker
- Docker Compose

### Start all services
```bash
docker-compose up -d --build
````

### Service URLs

* **Backend API:** [http://localhost:8000](http://localhost:8000)
* **Health Check:** [http://localhost:8000/health](http://localhost:8000/health)
* **Merchant Dashboard:** [http://localhost:3000](http://localhost:3000)
* **Checkout Page:** [http://localhost:3001](http://localhost:3001)

---

##  Test Merchant (Auto Seeded)

The application automatically seeds a test merchant on startup.

* **Email:** [test@example.com](mailto:test@example.com)
* **API Key:** key_test_abc123
* **API Secret:** secret_test_xyz789

---

##  API Endpoints

### Health Check

```http
GET /health
```

### Create Order

```http
POST /api/v1/orders
Headers:
X-Api-Key: key_test_abc123
X-Api-Secret: secret_test_xyz789
```

### Create Payment

```http
POST /api/v1/payments
```

### Get Payment

```http
GET /api/v1/payments/{payment_id}
```

---

##  Payment Features

* UPI payments with VPA validation
* Card payments with:

  * Luhn algorithm validation
  * Card network detection
  * Expiry date validation
* Simulated payment processing
* Payment states: processing → success / failed

---

##  Frontend Features

### Merchant Dashboard (Port 3000)

* Merchant login
* View API credentials
* Total transactions
* Total amount processed
* Success rate
* Transactions list

### Checkout Page (Port 3001)

* Order summary
* UPI / Card payment options
* Processing state
* Payment success and failure pages

---

##  Screenshots

### Health Check

![Health Check](screenshots/01-health-check.png)

### Create Order

![Create Order](screenshots/02-create-order.png)

### Checkout Page

![Checkout Page](screenshots/03-checkout-page.png)

### Payment Success

![Payment Success](screenshots/04-payment-success.png)

### Merchant Login

![Merchant Login](screenshots/05-merchant-login.png)

### Merchant Dashboard

![Dashboard](screenshots/06-dashboard.png)

### Transactions Page

![Transactions](screenshots/07-transactions.png)

---


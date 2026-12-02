
# Rexort Restaurant

Rexort Restaurant is a responsive, full-stack restaurant website built to provide customers with a simple and convenient way to explore a food menu, add meals to a shopping cart, and place orders online.

The project was developed as a practical learning experience to understand frontend development, backend development, database integration, and the process of building a complete web application.


## Features

- Responsive design for desktop and mobile devices.
- Dynamic food menu loaded from Supabase.
- Shopping cart with quantity management.
- Add and remove individual food items.
- Automatic cart total calculation.
- Clear cart functionality.
- Customer checkout form.
- Order submission through an Express backend.
- Secure server-side price calculation.
- Order confirmation with a unique order number.
- Orders and order items stored in Supabase.



## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- Supabase (PostgreSQL)

### Development and Deployment Tools
- Visual Studio Code
- Git
- GitHub
- Render


## How It Works

Rexort Restaurant uses a frontend, backend, and database that work together.

1. Customers visit the website and browse the food menu.
2. The frontend requests available menu items from the Express backend.
3. The backend retrieves menu data from Supabase.
4. Customers add meals to their shopping cart and provide their delivery details.
5. When an order is submitted, the backend validates the information.
6. The backend retrieves the actual menu prices from Supabase and calculates the order total.
7. The order and its individual items are saved in the Supabase database.
8. The customer receives an order confirmation with an order number.

## Project Structure

```text
rexort-restaurant/
│
├── images/
├── index.html
├── style.css
├── script.js
├── server.js
├── supabaseClient.js
├── supabaseAdmin.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

**Note:** Environment variables are stored in a local `.env` file and are not committed to GitHub.


## Installation and Setup

Follow these steps to run Rexort Restaurant locally.

### 1. Clone the repository

```bash
git clone https://github.com/BASH-UI/REXORT-RESTAURANT.git
```

### 2. Navigate into the project folder

```bash
cd REXORT-RESTAURANT
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project folder and add your Supabase credentials:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_PUBLISHABLE_KEY=your_publishable_key
SUPABASE_SECRET_KEY=your_secret_key
```

### 5. Start the server

```bash
npm start
```

### 6. Open the website

Visit:

http://localhost:3000


## Live Demo

Visit the website: https://rexort-restaurant.onrender.com

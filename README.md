# Balanciaga Hub Project - Clothing Store E-Commerce Platform

## Overview

Balanciaga-Hub is a full-stack e-commerce application for a clothing store, built with **Spring Boot** backend and a modern web frontend. The platform enables customers to browse products, manage shopping carts, place orders, and allows businesses to monitor customer sentiment through reviews and feedback.

## Project Structure

```
capstone-api-starter/          # Spring Boot Backend API
├── src/
│   ├── main/
│   │   ├── java/org/yearup/
│   │   │   ├── controllers/        # REST API endpoints
│   │   │   ├── models/             # Data models
│   │   │   ├── data/               # Data Access Objects (DAOs)
│   │   │   ├── security/           # JWT authentication
│   │   │   └── configurations/     # Spring configurations
│   │   └── resources/
│   │       ├── application.properties
│   │       └── banner.txt
│   └── test/                       # Unit tests
├── database/
│   └── create_database_clothingstore.sql
├── pom.xml                         # Maven dependencies
└── target/                         # Compiled artifacts

capstone-web-applications/     # Frontend Application
└── capstone-client-clothingstore/
```

## Tech Stack

### Backend
- **Framework**: Spring Boot
- **Language**: Java
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Build Tool**: Maven
- **CORS**: Enabled for cross-origin requests

### Frontend
- Web-based client application for the clothing store

## Key Features

### API Endpoints
- **Authentication**: User login and registration
- **Products**: Browse and search clothing products
- **Categories**: Filter products by category
- **Shopping Cart**: Add/remove items from cart
- **Orders**: Place and manage orders
- **User Profile**: Manage user information

### Core Models
- `User` - User accounts with authentication
- `Product` - Clothing items with details
- `Category` - Product categories
- `ShoppingCart` / `ShoppingCartItem` - Cart management
- `Order` - Customer orders
- `Profile` - Extended user information

## Setup Instructions

### Prerequisites
- Java 11+
- Maven 3.6+
- MySQL 5.7+
- Git

### Database Setup

1. Create the database:
```bash
mysql -u root -p < database/create_database_clothingstore.sql
```

2. Update database credentials in `src/main/resources/application.properties`

### Build & Run

1. Clone the repository:
```bash
git clone <repository-url>
cd capstone-api-starter
```

2. Build the project:
```bash
./mvnw clean install
```

3. Run the application:
```bash
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`

## Default Credentials

### User Account
- **Username**: `user`
- **Password**: `password`

### Admin Account
- **Username**: `admin`
- **Password**: `password`

## Configuration

### Application Properties
Configure the following in `src/main/resources/application.properties`:
- Database connection details
- JWT secret key
- Server port
- CORS allowed origins

### Security Configuration
JWT authentication is implemented in the security module. Secure endpoints require a valid JWT token in the Authorization header.

## Testing

Run unit tests using Maven:
```bash
./mvnw test
```

Test data is available in `src/test/resources/test-data.sql`

## API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product details
- `GET /api/products/category/{categoryId}` - Get products by category

### Categories
- `GET /api/categories` - Get all categories

### Shopping Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `DELETE /api/cart/items/{itemId}` - Remove item from cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/{id}` - Get order details

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

## Project Goals

- Build a scalable e-commerce platform for clothing retail
- Implement secure user authentication and authorization
- Provide RESTful APIs for frontend integration
- Monitor and analyze customer sentiment through reviews
- Ensure responsive and user-friendly shopping experience

## Development Notes

### CORS Configuration
Cross-Origin Resource Sharing is configured in `src/main/java/org/yearup/configurations/CorsConfig.java` to allow frontend communication.

### Database Configuration
Database connection is managed in `src/main/java/org/yearup/configurations/DatabaseConfig.java`.

## Future Enhancements

- Product reviews and rating system
- Payment gateway integration
- Email notifications
- Order tracking
- Inventory management
- Admin dashboard
- Advanced search and filtering

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Submit a pull request

## License

MIT License

Copyright (c) 2025 Easyshop Project - Capstone Project

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.

## Support

For issues or questions, please contact the development team or create an issue in the repository.

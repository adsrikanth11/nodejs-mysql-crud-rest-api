<div align="center">
  <h1>🚀 Node.js, Express & MySQL CRUD REST API</h1>
  <p>
    <b>A robust, fully-featured REST API built with Express.js and MySQL.</b>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge" alt="Express.js" />
    <img src="https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  </p>
</div>

---

## 📖 Description

This is a comprehensive, production-ready **Node.js, Express.js, and MySQL CRUD Rest API**. It provides a solid foundation for any project needing a robust backend with complete entity management, including advanced querying and file uploading.

### ✨ Key Features

- **Full CRUD Operations**: Create, Read, Update, and Delete resources.
- **Advanced Querying**: Search, filter, and sort endpoints easily.
- **Pagination**: Efficiently load and navigate large sets of data.
- **File Uploads**: Built-in support for image/file uploads using Multer.
- **Data Validation**: Secure and strict request payload validation with Joi.
- **Error Handling**: Centralized, robust error handling middleware.
- **Environment Configuration**: Secure environment setups with `dotenv`.
- **Database Initialization**: Automated scripts to setup and seed your database easily.
- **Testing**: Built-in test script for API verification.

---

## 🛠 Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MySQL](https://www.mysql.com/)
- **Data Validation**: [Joi](https://joi.dev/)
- **Routing & File Upload**: [Multer](https://github.com/expressjs/multer)

---

## 📂 Project Structure

```text
├── public/                 # Static assets and uploaded files (images)
├── src/                    # Source code directory
│   ├── config/             # Database configuration
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Custom middlewares (e.g., error handling, validations, upload)
│   ├── models/             # Database queries and schema definitions
│   ├── routes/             # Express API routes
│   ├── services/           # Business logic
│   ├── utils/              # Utility classes and responses (ApiResponse, ErrorHandler)
│   ├── validations/        # Joi validation schemas
│   ├── server.js           # Application entry point
│   └── app.js              # Express app setup and middleware registration
├── .env                    # Environment variables (see .env.example)
├── package.json            # Project metadata and dependencies (updated to use src/server.js)
├── README.md               # Project documentation
├── run_setup.bat           # Windows batch script for automated setup
├── seedDB.js               # Script to seed the database with mock data
├── setupDB.js              # Script to create db tables
└── test_api.js             # API tester script
```

---

## 🚀 Getting Started

Follow these steps to get your development environment running.

### Prerequisites

- Node.js installed on your machine.
- MySQL server installed and running locally or remotely.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/srikanthambaldhage/nodejs-mysql-crud-rest-api.git
   cd nodejs-mysql-crud-rest-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (or use the one provided) and configure your database and port securely:
   ```env
   PORT=5000
   NODE_ENV=development
   BASE_URL=http://localhost:5000
   CLIENT_URL=http://localhost:4200

   DB_HOST = localhost
   DB_PORT = 3306
   DB_USER = root
   DB_PASSWORD = 
   DB_NAME = crud_db
   ```

4. **Initialize and Seed Database:**
   You can run the provided scripts to instantly structure and populate your MySQL database:
   ```bash
   # Create database tables
   npm run setup-db

   # Seed the database with sample products
   npm run seed-db
   ```
   *Tip: On Windows, you can simply run `run_setup.bat` to automate this process.*

5. **Start the Development Server:**
   ```bash
   npm run dev
   # OR
   npm start
   ```

---

## 🔗 API Endpoints

### Products Endpoint

Base URL: `/api/products`

| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/products` | Create a new product. |
| `GET` | `/api/products` | Get all products (supports `?search`, `?sort`, `?page`, `?limit`). |
| `GET` | `/api/products/by-id/:id` | Retrieve a specific product by its exact numeric `id`. |
| `GET` | `/api/products/by-slug/:slug` | Retrieve a specific product using its SEO-friendly `slug`. |
| `PATCH`| `/api/products/:id/upload-image`| Upload an image for a specific product. |
| `PUT` | `/api/products/:id` | Completely update an existing product. |
| `PATCH`| `/api/products/:id` | Partially update an existing product. |
| `DELETE`| `/api/products/:id` | Delete a product from the database. |

---

## 🗄️ Database Schema

The core table for this API is `products`.

```sql
CREATE TABLE IF NOT EXISTS products (
   id INT AUTO_INCREMENT PRIMARY KEY,
   name VARCHAR(150) UNIQUE NOT NULL,
   slug VARCHAR(150) UNIQUE NOT NULL,
   description TEXT,
   price DECIMAL(10, 2) NOT NULL,
   stock INT DEFAULT 0,
   category VARCHAR(50),
   image VARCHAR(255),
   is_active BOOLEAN DEFAULT TRUE,
   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
   CHECK (stock >= 0),
   CHECK (price >= 0),
   INDEX idx_products_name (name),
   INDEX idx_products_slug (slug),
   INDEX idx_products_category (category),
   INDEX idx_products_is_active (is_active)
);
```

---

## 🧪 Testing

The project includes an automatic robust testing script `test_api.js` to ensure your endpoints work appropriately. Run the tests via:

```bash
npm test
```
*Alternatively, you can test endpoints manually using tools like Postman, Insomnia, or cURL.*

---

## 🤝 Contributing

Contributions are always welcome! If you have any suggestions, bug reports, or enhancements, please feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 📬 Contact

**Srikanth Ambal Dhage**
- Email: adsrikanth11@gmail.com
- Project Link: [GitHub Repository](https://github.com/srikanthambaldhage/nodejs-mysql-crud-rest-api)

<p align="center">Made with ❤️ by Srikanth Ambal Dhage</p>

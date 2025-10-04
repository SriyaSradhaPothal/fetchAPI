# Book Management API

A RESTful API for managing books built with Node.js and Express, following the exact pattern from the provided guide.

## 🚀 Quick Start

### Method 1: Using npm (Recommended)
```bash
npm run start
```

### Method 2: Using batch file (Windows)
Double-click `start-server.bat`

### Method 3: Manual start
```bash
node server.js
```

**If you get "port already in use" error:**
1. Run: `taskkill /F /IM node.exe` (Windows)
2. Then run: `npm run start`

**To stop the server:**
- Press `Ctrl+C` in the terminal, OR
- Double-click `stop-server.bat` (Windows)

## 📚 API Endpoints

### GET /books
Get all books
```bash
curl http://localhost:3000/books
```

### POST /books
Add a new book
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"New Book","author":"Author Name"}'
```

### PUT /books/:id
Update a book by ID
```bash
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title","author":"Updated Author"}'
```

### DELETE /books/:id
Delete a book by ID
```bash
curl -X DELETE http://localhost:3000/books/1
```

### GET /health
Health check endpoint
```bash
curl http://localhost:3000/health
```

## 📖 Book Object Structure

```json
{
  "id": 1,
  "title": "Book Title",
  "author": "Author Name"
}
```

## 🛠️ Features

- ✅ **CRUD Operations**: Create, Read, Update, Delete books
- ✅ **Input Validation**: Validates title and author fields
- ✅ **Error Handling**: Comprehensive error responses
- ✅ **CORS Support**: Cross-origin requests enabled
- ✅ **Security Headers**: Helmet.js for security
- ✅ **Request Logging**: Morgan for HTTP request logging
- ✅ **Health Check**: Server health monitoring
- ✅ **Graceful Shutdown**: Proper process termination

## 📦 Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **helmet**: Security middleware
- **morgan**: HTTP request logger
- **nodemon**: Development server (dev dependency)

## 🧪 Testing with Postman

1. Import the following collection into Postman:

```json
{
  "info": {
    "name": "Book Management API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get All Books",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "http://localhost:3000/books",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["books"]
        }
      }
    },
    {
      "name": "Add New Book",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"title\": \"Sample Book\",\n  \"author\": \"Sample Author\"\n}"
        },
        "url": {
          "raw": "http://localhost:3000/books",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["books"]
        }
      }
    }
  ]
}
```

2. Run the requests to test all endpoints

## 🔧 Development

```bash
# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Start production server
npm run start
```

## 📝 Sample Data

The API comes with 5 sample books pre-loaded:
- The Great Gatsby - F. Scott Fitzgerald
- To Kill a Mockingbird - Harper Lee
- 1984 - George Orwell
- Pride and Prejudice - Jane Austen
- The Catcher in the Rye - J.D. Salinger

## 🌐 Server Information

- **Port**: 3000
- **Base URL**: http://localhost:3000
- **Health Check**: http://localhost:3000/health
- **API Documentation**: http://localhost:3000/

## 📋 Response Format

All responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Validation errors"]
}
```

## 🚀 Production Deployment

1. Set environment variables:
   ```bash
   export PORT=3000
   export NODE_ENV=production
   ```

2. Start the server:
   ```bash
   npm run start
   ```

## 📄 License

MIT License - see LICENSE file for details.

---

Built following the exact pattern from the provided guide! 🎯
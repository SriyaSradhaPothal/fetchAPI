/**
 * Book Management API Server
 * RESTful API for managing books using Node.js and Express
 * 
 * Endpoints:
 * GET /books - Get all books
 * POST /books - Add a new book
 * PUT /books/:id - Update a book by ID
 * DELETE /books/:id - Delete a book by ID
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(morgan('combined')); // Logging
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// In-memory storage for books
let books = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald"
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee"
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell"
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen"
    },
    {
        id: 5,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger"
    }
];

// Helper function to generate next ID
const getNextId = () => {
    return books.length > 0 ? Math.max(...books.map(book => book.id)) + 1 : 1;
};

// Helper function to find book by ID
const findBookById = (id) => {
    return books.find(book => book.id === parseInt(id));
};

// Helper function to validate book data
const validateBook = (book) => {
    const errors = [];
    
    if (!book.title || typeof book.title !== 'string' || book.title.trim().length === 0) {
        errors.push('Title is required and must be a non-empty string');
    }
    
    if (!book.author || typeof book.author !== 'string' || book.author.trim().length === 0) {
        errors.push('Author is required and must be a non-empty string');
    }
    
    return errors;
};

// Routes

// GET /books - Return all books
app.get('/books', (req, res) => {
    try {
        console.log(`GET /books - Returning ${books.length} books`);
        res.status(200).json({
            success: true,
            data: books,
            count: books.length
        });
    } catch (error) {
        console.error('Error getting books:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// GET /books/:id - Get a specific book by ID
app.get('/books/:id', (req, res) => {
    try {
        const { id } = req.params;
        const book = findBookById(id);
        
        if (!book) {
            return res.status(404).json({
                success: false,
                message: `Book with ID ${id} not found`
            });
        }
        
        console.log(`GET /books/${id} - Found book: ${book.title}`);
        res.status(200).json({
            success: true,
            data: book
        });
    } catch (error) {
        console.error('Error getting book:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
    try {
        const { title, author } = req.body;
        
        // Validate input
        const validationErrors = validateBook({ title, author });
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }
        
        // Create new book
        const newBook = {
            id: getNextId(),
            title: title.trim(),
            author: author.trim()
        };
        
        books.push(newBook);
        
        console.log(`POST /books - Added new book: ${newBook.title} by ${newBook.author}`);
        res.status(201).json({
            success: true,
            message: 'Book added successfully',
            data: newBook
        });
    } catch (error) {
        console.error('Error adding book:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// PUT /books/:id - Update a book by ID
app.put('/books/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { title, author } = req.body;
        
        // Find the book
        const bookIndex = books.findIndex(book => book.id === parseInt(id));
        if (bookIndex === -1) {
            return res.status(404).json({
                success: false,
                message: `Book with ID ${id} not found`
            });
        }
        
        // Validate input
        const validationErrors = validateBook({ title, author });
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }
        
        // Update the book
        const updatedBook = {
            id: parseInt(id),
            title: title.trim(),
            author: author.trim()
        };
        
        books[bookIndex] = updatedBook;
        
        console.log(`PUT /books/${id} - Updated book: ${updatedBook.title} by ${updatedBook.author}`);
        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: updatedBook
        });
    } catch (error) {
        console.error('Error updating book:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// DELETE /books/:id - Delete a book by ID
app.delete('/books/:id', (req, res) => {
    try {
        const { id } = req.params;
        const bookIndex = books.findIndex(book => book.id === parseInt(id));
        
        if (bookIndex === -1) {
            return res.status(404).json({
                success: false,
                message: `Book with ID ${id} not found`
            });
        }
        
        const deletedBook = books[bookIndex];
        books.splice(bookIndex, 1);
        
        console.log(`DELETE /books/${id} - Deleted book: ${deletedBook.title}`);
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: deletedBook
        });
    } catch (error) {
        console.error('Error deleting book:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Book Management API is running',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// API documentation endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Book Management API',
        version: '1.0.0',
        endpoints: {
            'GET /books': 'Get all books',
            'GET /books/:id': 'Get a specific book by ID',
            'POST /books': 'Add a new book',
            'PUT /books/:id': 'Update a book by ID',
            'DELETE /books/:id': 'Delete a book by ID',
            'GET /health': 'Health check'
        },
        example: {
            method: 'POST',
            url: '/books',
            body: {
                title: 'Example Book',
                author: 'Example Author'
            }
        }
    });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
});

// Global error handler
app.use((error, req, res, next) => {
    console.error('Global error handler:', error);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('📚 Book Management API Server');
    console.log('='.repeat(50));
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 API URL: http://localhost:${PORT}`);
    console.log(`📖 Health check: http://localhost:${PORT}/health`);
    console.log(`📚 Books endpoint: http://localhost:${PORT}/books`);
    console.log('='.repeat(50));
    console.log('Available endpoints:');
    console.log('  GET    /books      - Get all books');
    console.log('  GET    /books/:id  - Get book by ID');
    console.log('  POST   /books      - Add new book');
    console.log('  PUT    /books/:id  - Update book by ID');
    console.log('  DELETE /books/:id  - Delete book by ID');
    console.log('  GET    /health     - Health check');
    console.log('='.repeat(50));
    console.log('💡 Test with Postman or curl commands');
    console.log(`💡 Example: curl http://localhost:${PORT}/books`);
    console.log('='.repeat(50));
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT received. Shutting down gracefully...');
    process.exit(0);
});

module.exports = app;

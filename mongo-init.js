// MongoDB initialization script for Docker
// This script runs when the MongoDB container starts for the first time

// Switch to the portfolio database
db = db.getSiblingDB('portfolio');

// Create collections with initial indexes
db.createCollection('contacts');

// Create indexes for better performance
db.contacts.createIndex({ "email": 1 });
db.contacts.createIndex({ "createdAt": -1 });
db.contacts.createIndex({ "status": 1 });

// Insert a test document to verify setup (optional)
db.contacts.insertOne({
  name: "Test Contact",
  email: "test@example.com",
  subject: "Test Message",
  message: "This is a test message to verify the database setup.",
  status: "new",
  createdAt: new Date()
});

print("Portfolio database initialized successfully!");
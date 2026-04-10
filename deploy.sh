#!/bin/bash

# RescueBite Backend Deployment Script

echo "Starting RescueBite Backend Deployment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm install

# Set production environment
export NODE_ENV=production

# Check if MongoDB is running (if using local MongoDB)
if command -v mongod &> /dev/null; then
    echo "MongoDB found. Starting local instance..."
    mongod --fork --logpath /var/log/mongodb.log --dbpath /var/lib/mongodb
fi

# Start the server
echo "Starting RescueBite Backend Server..."
npm start

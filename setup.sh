#!/bin/bash

echo "Setting up Job Application Tracker..."
echo

echo "1. Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install backend dependencies"
    exit 1
fi

echo
echo "2. Setting up Backend Environment..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Backend .env file created. Please configure your environment variables."
else
    echo "Backend .env file already exists."
fi

echo
echo "3. Installing Frontend Dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install frontend dependencies"
    exit 1
fi

echo
echo "4. Setup completed successfully!"
echo
echo "To start the application:"
echo "  Backend: cd backend && npm run dev"
echo "  Frontend: cd frontend && npm run dev"
echo
echo "Make sure to:"
echo "1. Configure your MongoDB connection in backend/.env"
echo "2. Update JWT_SECRET in backend/.env"
echo "3. Start MongoDB service"
echo
echo "Then access the application at http://localhost:3000"
echo "API will be available at http://localhost:5000"
echo
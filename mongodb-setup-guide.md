# Alternative MongoDB Connection Options

## Current Setup
- MongoDB Atlas cluster: cluster0.tmaqosm.mongodb.net
- Database: alfredleslie_db
- Status: IP Whitelisting required

## Option 1: MongoDB Atlas (Current - Recommended)
MONGODB_URI=mongodb+srv://Alfredlesslie:Alfred%402005@cluster0.tmaqosm.mongodb.net/alfredleslie_db?retryWrites=true&w=majority&appName=Cluster0

## Option 2: Local MongoDB (If you have MongoDB installed locally)
# MONGODB_URI=mongodb://localhost:27017/alfredleslie_db

## Option 3: MongoDB Atlas with All IPs (Development Only)
# Same as Option 1, but configure 0.0.0.0/0 in Atlas Network Access

## Instructions:
1. Copy the desired MONGODB_URI to your .env file
2. For Atlas: Add your IP to Network Access in MongoDB Atlas dashboard
3. For local: Install MongoDB Community Edition locally
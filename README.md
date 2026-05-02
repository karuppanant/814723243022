Project Overview

The Priority Notification Engine is a full-stack application designed to aggregate, sort, and display notifications from an external evaluation service. The system implements a custom priority logic to ensure that critical updates are presented to the user in a structured and timely manner.


Technical Architecture

The application is built using a decoupled architecture:

Backend: Node.js with Express.js, providing a RESTful API.

Frontend: React.js, implementing a dynamic data table with conditional styling.

Data Source: Integration with an external evaluation service via Bearer Token authentication.

Core Features

1. Priority Sorting Logic
The engine processes incoming notifications based on a predefined hierarchy:

Placement: Highest priority (Rank 3)

Result: Medium priority (Rank 2)

Event: Standard priority (Rank 1)

If two notifications share the same priority rank, the system further sorts them by timestamp, ensuring the most recent information appears first.

2. Backend API
The server-side component handles the following:

Secure communication with the external API using Axios.

Data normalization and error handling.

CORS configuration to allow seamless frontend integration.

Server-side logging for monitoring system health and data flow.

3. Frontend Interface
The React-based user interface includes:

Asynchronous data fetching with React Hooks (useEffect, useState).

Dynamic table rendering with fallback content for missing data fields.

Responsive styling via CSS to categorize rows based on notification type.

Installation and Setup

Prerequisites

Node.js (v14.x or higher)

npm (v6.x or higher)


Backend Configuration

Navigate to the /backend directory.

Install dependencies: npm install express cors axios.

Ensure the middleware logger is present in the specified directory.

Start the server: node priorityEngine.js.

The API will be available at http://localhost:5000/api/notifications.

Frontend Configuration
Navigate to the /frontend directory.

Install dependencies: npm install axios.

Start the development server: npm start.

The interface will open at http://localhost:3000.

API Documentation
Endpoint: /api/notifications

Method: GET

Response Format: JSON array containing the top 5 prioritized notifications.

Error Handling
The system includes comprehensive error boundaries:

Backend: Catches network timeouts and authentication failures, returning a 500 status code.

Frontend: Implements optional chaining and state checks to prevent application crashes during data loading or when encountering malformed JSON objects.
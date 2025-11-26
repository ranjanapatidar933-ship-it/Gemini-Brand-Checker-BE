# Gemini Brand Checker Backend

A Node.js/Express backend application that uses **Google Gemini AI** to analyze content and detect brand mentions with text similarity logic (exact and fuzzy matching).

---

## 🚀 Features

- **Brand Analysis using Google Gemini AI**
  - Fixed Model: `gemini-2.0-flash-lite`
  - Fixed Temperature: `0.2`
  - Max Output Tokens: `400`
- **Brand Mention Detection**
  - Exact and approximate match using Dice similarity algorithm
- **Secure & Scalable Backend**
  - Helmet for HTTP header security
  - CORS for cross-origin access
  - Express-rate-limit for abuse prevention
- **Logging & Utilities**
  - Morgan for request logging
  - CSV export support

---

## 📌 Fixed Gemini Model Configuration

| Config Key        | Value                  |
|-------------------|-------------------------|
| Model Name        | `gemini-2.0-flash-lite` |
| Temperature       | `0.2`                   |
| Max Output Tokens | `400`                   |

These values are **hardcoded and fixed** inside the application for consistent AI response behavior.  
They **cannot be modified via API input**.


## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Generative AI API key

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your configuration:
   ```
   GOOGLE_API_KEY=your_google_generative_ai_api_key
   PORT=3000
   NODE_ENV=development
   ```

## Project Structure

```
.
├── app.js                    # Main application entry point
├── package.json              # Project dependencies
├── controllers/
│   └── brandController.js    # Brand-related business logic
├── routes/
│   └── apiRoutes.js          # API route definitions
├── utils/
│   └── matchingAlgorithms.js # Utility functions for brand matching
└── README.md                 # This file
```

## Scripts

- **`npm run dev`**: Start the development server with auto-reload (nodemon)
- **`npm start`**: Build and run the application with nodemon
- **`npm run build`**: Compile TypeScript (if applicable)

## API Endpoints

The API is built with Express and provides endpoints for brand checking and analysis. See `routes/apiRoutes.js` for detailed endpoint definitions.

## Dependencies

- **express**: Web application framework
- **@google/generative-ai**: Google's Generative AI SDK
- **cors**: Cross-origin resource sharing middleware
- **helmet**: Security middleware for HTTP headers
- **express-rate-limit**: Rate limiting middleware
- **morgan**: HTTP request logger
- **dotenv**: Environment variable management
- **csv-stringify**: CSV formatting utility
- **node-fetch**: Fetch API for Node.js
- **nodemon**: Development server with auto-reload

## Development

To start development:

```bash
npm run dev
```

The server will start and automatically reload on file changes thanks to nodemon.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GOOGLE_API_KEY` | Google Generative AI API key | Required |
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment (development/production) | development |

## Security

The application includes:
- Helmet for secure HTTP headers
- Rate limiting for endpoint protection
- CORS configuration for controlled cross-origin requests
- Environment variable management for sensitive data

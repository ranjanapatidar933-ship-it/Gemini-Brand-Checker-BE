# Gemini Brand Checker Backend

A Node.js/Express backend application that uses Google's Generative AI (Gemini) to analyze and check brand-related information.

## Features

- **Brand Analysis**: Utilize Google Gemini AI to check and analyze brand information
- **Rate Limiting**: Built-in rate limiting to prevent abuse
- **Security**: Helmet integration for HTTP header security
- **CORS Support**: Cross-origin resource sharing enabled
- **Request Logging**: Morgan middleware for HTTP request logging
- **CSV Export**: CSV stringification support for data export
- **Real-time Development**: Nodemon for auto-reload during development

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

## License

ISC

## Author

Balaji798

# Express.js Dashboard Template

A modern Express.js dashboard template with a clean and responsive design. This template provides a solid foundation for building web applications with Express.js.

## Features

- Modern dashboard layout with statistics cards
- Responsive design that works on all devices
- EJS templating engine
- Clean project structure
- Error handling pages
- Static file serving
- Development mode with auto-reload

## Project Structure

```
express-template/
├── src/
│   ├── routes/
│   │   └── home.js
│   ├── views/
│   │   ├── home.ejs
│   │   └── error.ejs
│   ├── public/
│   │   └── css/
│   │       └── style.css
│   └── server.js
└── package.json
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/kavya29110/FSD_PRACTICAL11_DASHBOARD.git
   cd FSD_PRACTICAL11_DASHBOARD
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser

## Available Scripts

- `npm start`: Runs the app in production mode
- `npm run dev`: Runs the app in development mode with auto-reload

## Routes

- `/home`: Dashboard page with statistics and quick actions
- `/`: Redirects to the dashboard

## Technologies Used

- Express.js
- EJS Template Engine
- Morgan for HTTP request logging
- Dotenv for environment variables
- Nodemon for development

## License

This project is open source and available under the [MIT License](LICENSE).
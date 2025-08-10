# Nepal Sampati Backend

## Overview
Nepal Sampati is a backend application built with Node.js and Express. It serves as the backend for the Nepal Sampati project, providing RESTful APIs to manage data related to the application.

## Project Structure
```
nepal-sampati-backend
├── src
│   ├── app.js               # Entry point of the application
│   ├── controllers          # Contains business logic for routes
│   │   └── index.js
│   ├── routes               # Defines API endpoints
│   │   └── index.js
│   ├── models               # Data models for the application
│   │   └── index.js
│   └── config               # Configuration files
│       └── db.js
├── package.json             # NPM configuration file
├── .env                     # Environment variables
└── README.md                # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/nepal-sampati-backend.git
   ```

2. Navigate to the project directory:
   ```
   cd nepal-sampati-backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables. Example:
   ```
   DATABASE_URL=mongodb://localhost:27017/nepal-sampati
   PORT=3000
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```

2. The server will run on the specified port (default is 3000). You can access the API at `http://localhost:3000`.

## API Endpoints
- **GET /api/data**: Retrieve data
- **POST /api/data**: Create new data
- **PUT /api/data/:id**: Update existing data
- **DELETE /api/data/:id**: Delete data

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

peak at data

```
docker-compose up -d
docker exec -it sampati_postgres psql -U sampati_user -d sampati_db
\dt
```

## License
This project is licensed under the MIT License. See the LICENSE file for details.
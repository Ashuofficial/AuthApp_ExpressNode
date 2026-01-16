# AuthApp

A Node.js backend application using Express for authentication, authorization in a MERN stack.
we have created a for register and login 
also role based access based on if user is Admin, Student, Visitor

# initially I have installed
with npm i -- express, nodemon, mongoose, dotenv, bcrypt

## Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Run `npm install` to install the dependencies.

## Usage

To start the server, run:

```
node index.js

also 

npm run dev---- with nodemon support 
```

The server will start on port 3000 by default. You can change the port by setting the `PORT` environment variable.

## API Endpoints

- `GET /` : Returns a welcome message "Hello World!"
-  `register`, `login`, `student`, `admin`---this are also API endpoints

## Dependencies

- Express: ^5.2.1

## License

ISC
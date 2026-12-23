# Personal Portfolio Management System

## 1. Project Overview

This project is a REST API for managing personal professional profiles. It was developed using Node.js and Express.js.

The API allows users to create, view, update, and delete professional profiles through HTTP requests.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- MVC Architecture

## 3. Project Structure

The project follows the Model-View-Controller (MVC) architecture.

- **models/** — manages profile data and CRUD operations.
- **controllers/** — handles incoming requests and sends responses.
- **routes/** — defines API endpoints using Express Router.
- **middleware/** — contains validation, logging, and error-handling middleware.
- **app.js** — configures the Express application and starts the server.

## 4. Installation and Setup

1. Install Node.js.
2. Initialize the project using `npm init -y`.
3. Install Express.js using `npm install express`.
4. Start the server:

```bash
npm start
```

The server runs at:

`http://localhost:3000`

## 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get a profile by ID |
| POST | /api/profiles | Create a new profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

### Profile Data

Each profile contains:

- id
- name
- email
- professionalTitle
- biography

## 6. Middleware and Error Handling

The project uses several middleware functions:

- **logger.js** — logs HTTP requests, including their method and URL.
- **validateProfile.js** — checks required fields, data types, empty values, and email format.
- **errorHandler.js** — handles errors centrally and returns JSON responses.

The application also handles unknown routes and returns a 404 status code.

## 7. Testing

All API endpoints were tested using Postman.

The following cases were tested:

- Creating a profile successfully.
- Retrieving all profiles.
- Retrieving a profile by ID.
- Updating an existing profile.
- Deleting a profile.
- Requesting a profile that does not exist.
- Sending a request without required fields.
- Sending an invalid email address.
- Sending fields containing only spaces.
- Requesting an unknown route.
- Sending invalid JSON.

Screenshots of the tests will be added below.

### 7.1 Create Profile

<img width="1431" height="807" alt="{CF7C47C2-0FB6-4DE4-A548-104378C7FFEA}" src="https://github.com/user-attachments/assets/ca04f149-3fc4-4eec-83a4-cb624d02e99f" />


### 7.2 Get All Profiles

<img width="1434" height="791" alt="image" src="https://github.com/user-attachments/assets/aad12db7-633b-4e23-9cab-8f977677d20c" />


### 7.3 Get Profile by ID

<img width="1434" height="859" alt="{2E69B7BD-7A94-454D-B3B5-1F6667777F65}" src="https://github.com/user-attachments/assets/336e6295-ec9c-4c39-8e68-ecb79a2d2b5f" />

### 7.4 Update Profile

<img width="1432" height="841" alt="{0456F95E-BA49-4628-9085-C0610E4B2EAB}" src="https://github.com/user-attachments/assets/1b44b6a4-f4ce-4fc0-8381-c083fd6b2a47" />


### 7.5 Delete Profile

<img width="1436" height="894" alt="{A272C4D3-DD3D-423A-A548-758F9B0D223C}" src="https://github.com/user-attachments/assets/d81e8a8a-40c2-4b08-89fd-6f2d918cc09f" />


### 7.6 Validation Errors

<img width="1435" height="882" alt="{F9CBCB0A-D4D7-4EDC-B752-BFAE8B00E2EA}" src="https://github.com/user-attachments/assets/647a0541-75ba-42a0-b594-dc5898cca9f9" />


### 7.7 Error Handling

<img width="1437" height="789" alt="{C12238CC-ACCA-421D-AFFC-21BABE3B96C2}" src="https://github.com/user-attachments/assets/cfd0bffc-4eca-4329-a112-0e6e5bf6d3bf" />


## 8. Conclusion

During this assignment, I developed a REST API using Node.js and Express.js. I practiced implementing CRUD operations, organizing an application using MVC architecture, creating middleware, and handling errors.

I also learned how to test HTTP endpoints using Postman.

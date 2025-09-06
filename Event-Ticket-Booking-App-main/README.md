# Event Ticket Booking App

This is a full-stack event ticket booking application built with the MERN stack (MongoDB, Express.js, React, Node.js). It allows users to register, log in, browse events, and book tickets.

## Features

-   **User Authentication:** Secure user registration and login functionality.
-   **Event Management:** CRUD (Create, Read, Update, Delete) operations for events.
-   **Ticket Booking:** Users can book tickets for available events.
-   **Modern UI:** A redesigned, modern user interface with a dark theme.

## Technologies Used

-   **Frontend:**
    -   React
    -   Vite
    -   Axios
    -   React Router
-   **Backend:**
    -   Node.js
    -   Express.js
    -   MongoDB (with Mongoose)
    -   JWT (JSON Web Tokens) for authentication
    -   bcryptjs for password hashing

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

-   Node.js and npm installed on your machine.
-   A MongoDB database (local or cloud-based).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/C-MOHAMMED-ZAID/Event-Ticket-Booking-App.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd Event-Ticket-Booking-App-main
    ```

3.  **Install Backend Dependencies:**
    ```bash
    cd Backend
    npm install
    ```

4.  **Install Frontend Dependencies:**
    ```bash
    cd ../Frontend
    npm install
    ```

### Configuration

1.  **Backend:**
    -   Create a `.env` file in the `Backend` directory.
    -   Add the following environment variables:
        ```
        MONGO_URI=<your_mongodb_connection_string>
        PORT=5000
        JWT_SECRET=your_jwt_secret_key
        ```

### Running the Application

1.  **Start the Backend Server:**
    -   Navigate to the `Backend` directory and run:
        ```bash
        npm start
        ```
    -   The backend server will start on the port specified in your `.env` file (e.g., 5000).

2.  **Start the Frontend Development Server:**
    -   Navigate to the `Frontend` directory and run:
        ```bash
        npm start
        ```
    -   The frontend development server will start on `http://localhost:5173`.

3.  **Access the Application:**
    -   Open your web browser and go to `http://localhost:5173`.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
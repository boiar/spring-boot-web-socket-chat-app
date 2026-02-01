# Spring Boot WebSocket Chat Application

![WEB_SOCKET_APP](./project.png)

A real-time chat application built with Spring Boot, WebSocket (STOMP), and SockJS. This application allows users to join a public chat room and exchange messages in real-time.

## Features

*   **Real-Time Messaging**: Instant message delivery using WebSocket technology.
*   **User Notifications**: Broadcasts when a new user joins the chat.
*   **STOMP Protocol**: Uses Simple Text Oriented Messaging Protocol for message handling.
*   **SockJS Fallback**: Ensures connectivity even if WebSocket is not supported by the browser.

## Technologies Used

*   **Java 21**
*   **Spring Boot 3.5.10** (Web, WebSocket)
*   **Maven** (Build tool)
*   **Lombok** (Boilerplate code reduction)
*   **HTML/JS/CSS** (Frontend)

## Getting Started

### Prerequisites

*   Java Development Kit (JDK) 21
*   Maven

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/boiar/spring-boot-web-socket-chat-app.git
    cd chat
    ```

2.  **Build the project:**
    ```bash
    ./mvnw clean install
    ```

### Running the Application

You can run the application using the Maven wrapper:

```bash
./mvnw spring-boot:run
```

The application will start on `http://localhost:8080`.

## Usage

1.  Open your web browser and navigate to `http://localhost:8080`.
2.  Enter a username to join the chat.
3.  Open the same URL in another tab or a private window to simulate a second user.
4.  Start chatting! Messages will appear instantly in all connected client windows.

## API / WebSocket Endpoints

*   **WebSocket Endpoint**: `/ws` (with SockJS support)
*   **Application Destination Prefix**: `/app`
*   **Topic Prefix**: `/topic`

### STOMP Destinations

*   **Send Message**: `/app/chat.send-message`
    *   Payload: `{"sender": "username", "content": "message", "type": "CHAT"}`
*   **Add User**: `/app/chat.add-user`
    *   Payload: `{"sender": "username", "type": "JOIN"}`
*   **Subscribe to Public Chat**: `/topic/public`

## Frontend Structure

*   `index.html`: Main entry point for the chat interface.
*   `js/main.js`: Handles WebSocket connection, STOMP subscription, and DOM updates.
*   `css/main.css`: Styling for the chat UI.

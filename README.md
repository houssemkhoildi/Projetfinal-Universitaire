# Projetfinal-Universitaire

A modern event management web application built with React, TypeScript, and Vite. This application allows users to view, create, like, and delete events with a beautiful and responsive user interface.

## Features

- 📅 View all events in a beautiful card layout
- ➕ Create new events with title, description, date, and location
- ❤️ Like/unlike events
- 🗑️ Delete events
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations

## Screenshots

### Event List
![Event List](./screenshot-event-list.png)

### Add New Event
![Add Event](./screenshot-add-event.png)

## Prerequisites

Before running this project, make sure you have installed:

- [Node.js](https://nodejs.org/) (version 14 or higher)
- npm (comes with Node.js)

## Installation & Setup

Follow these steps to run the project locally:

### 1. Clone the repository

```bash
git clone https://github.com/houssemkhoildi/Projetfinal-Universitaire.git
cd Projetfinal-Universitaire
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the JSON Server (Backend)

Open a terminal and run:

```bash
npx json-server --watch db.json --port 3001
```

This will start a mock REST API server on `http://localhost:3001`

### 4. Start the Development Server (Frontend)

Open another terminal and run:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Usage

1. **View Events**: The homepage displays all available events
2. **Add Event**: Click the "Add Event" button in the navigation to create a new event
3. **Like Event**: Click the heart icon on any event card to like/unlike it
4. **Delete Event**: Click the trash icon to remove an event (confirmation required)

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: CSS3 with modern design principles
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Backend (Mock)**: JSON Server

## Project Structure

```
project-final/
├── src/
│   ├── components/       # React components
│   │   ├── EventCard.tsx
│   │   ├── EventList.tsx
│   │   ├── EventForm.tsx
│   │   └── navbar.tsx
│   ├── service/          # API service layer
│   │   └── api.ts
│   ├── types/            # TypeScript type definitions
│   │   └── Event.ts
│   ├── App.tsx           # Main application component
│   ├── App.css           # Application styles
│   └── main.tsx          # Application entry point
├── db.json               # JSON Server database
├── package.json
└── vite.config.ts
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is open source and available under the MIT License.

## Author

Houssem Eddin Khoildi

# witTaskFlow

A React-based demo application built to explore and implement public and
private layouts, nested routing, protected routes, and authentication
state management.

## Overview

TaskFlow is a frontend learning project developed using React and React
Router. It demonstrates how to structure a React application with
separate public and private sections, manage authentication state
through React Context, and protect application routes based on
authentication status.

The project focuses on understanding application architecture and
routing behavior through hands-on implementation.

## Features

-   **Public Layout:** Shared navigation, page content, and footer for
    publicly accessible pages.
-   **Private Layout:** Dashboard layout with sidebar navigation and a
    header.
-   **Nested Routing:** Uses React Router's nested routes and `Outlet`
    component.
-   **Protected Routes:** Restricts access to private pages using a
    reusable `RequireAuth` component.
-   **Authentication Context:** Centralized authentication state
    management using React Context API.
-   **Logout:** Clears the simulated authentication state and redirects
    to the home page.

## Technology Stack

-   React
-   JavaScript (ES6+)
-   Vite
-   React Router DOM
-   React Context API
-   HTML5
-   CSS

## Application Structure

``` text
src/
├── components/
├── context/
│   └── AuthContext.jsx
├── layouts/
│   ├── PublicLayout.jsx
│   └── PrivateLayout.jsx
├── pages/
│   ├── public/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Login.jsx
│   └── private/
│       ├── Dashboard.jsx
│       ├── Tasks.jsx
│       ├── Profile.jsx
│       └── Billing.jsx
├── routes/
│   ├── AppRoutes.jsx
│   └── RequireAuth.jsx
├── App.jsx
└── main.jsx
```

## Application Routes

  Route          Access    Description
  -------------- --------- --------------
  `/`            Public    Home page
  `/about`       Public    About page
  `/login`       Public    Login page
  `/dashboard`   Private   Dashboard
  `/tasks`       Private   Tasks page
  `/profile`     Private   Profile page
  `/billing`     Private   Billing page

## Authentication Flow

1.  A user visits a private route.
2.  `RequireAuth` checks the authentication state through `useAuth()`.
3.  If the user is not authenticated, React Router redirects them to the
    login page.
4.  After successful demo login, the authentication state is updated
    through `AuthContext`.
5.  The user is redirected to the dashboard.
6.  On logout, the stored user state is cleared.

> **Note:** Authentication in this project is simulated for learning
> authentication or security. A production application should use
> backend authentication and server-side authorization.

## Installation and Setup

### Prerequisites

-   Node.js
-   npm
-   Git

### Clone the Repository

``` bash
git clone https://github.com/HabiburRahman47/react-layout-architecture.git
cd react-layout-architecture
```

### Install Dependencies

``` bash
npm install
```

### Start Development Server

``` bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Learning Outcomes

Through this project, the following React concepts were explored and
implemented:

-   React component composition
-   Props and component hierarchy
-   React Context API
-   `useState` and `useEffect` hooks
-   Custom hooks
-   React Router configuration
-   Nested routes and `Outlet`
-   Public and private layouts
-   Protected routes and navigation redirects
-   Separation of concerns and basic project organization

## Future Improvements

-   Integrate a Spring Boot backend.
-   Implement real authentication and authorization.
-   Introduce secure session management using HttpOnly cookies.
-   Implement task creation, updating, and deletion.
-   Add role-based access control.
-   Improve UI responsiveness and user experience.

## License

This project is intended for educational and portfolio purposes.

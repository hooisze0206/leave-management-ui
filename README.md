# Leave Management System

A web-based Leave Management System built with React. This application allows employees and managers to manage leave requests, view leave balances, and handle employee records.

## Features

- Employee management (add, view, update employees)
- Department and position management
- Leave request and approval workflow
- Leave balance tracking
- Feedback and reporting modules
- Role-based access (Admin, Manager, Employee)

## Tech Stack

- **Frontend:** React, React Router, RSuite, React-Bootstrap
- **Backend API:** Expects a RESTful API (default: `http://localhost:8000`)
- **Proxy:** Configured via `src/setupProxy.js` for API requests

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd my-ui
   ```

2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```

3. **Configure API Proxy:**

   The app proxies API requests (e.g., `/api/department`) to your backend server at `http://localhost:8000`.  
   See [`src/setupProxy.js`](src/setupProxy.js) for details.

4. **Start the development server:**
   ```sh
   npm start
   # or
   yarn start
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

### API Endpoints

- The frontend expects the backend API to be available at `/api/...` endpoints.
- Example: `GET /api/department` fetches the list of departments.

### Folder Structure

- `src/components/` — Main React components (Employee, LeaveApplication, Feedbacks, etc.)
- `src/Common/` — Shared hooks and utilities
- `src/UI/` — UI components (Button, Modal, etc.)
- `src/setupProxy.js` — Proxy configuration for API requests

## Customization

- **API URL:**  
  Update the proxy target in [`src/setupProxy.js`](src/setupProxy.js) if your backend runs on a different host or port.

- **Roles:**  
  User roles are managed via session storage and checked throughout the app.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](LICENSE)
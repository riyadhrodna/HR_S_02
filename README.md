# HR Management System

A modern HR management system built with React, TypeScript, and Vite. Features include attendance tracking, leave management, business cards, and profile management.

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with RTL support
- **Code Quality**: ESLint (Airbnb config) + Prettier
- **Git Hooks**: Husky + lint-staged

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd hr-management-system
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building

Create a production build:

```bash
npm run build
```

The build files will be generated in the `dist` directory.

### Code Quality

Run linting:

```bash
npm run lint
```

Fix linting issues automatically:

```bash
npm run lint:fix
```

Format code with Prettier:

```bash
npm run format
```

## Project Structure

```
src/
├── app/
│   ├── routes/          # Route components
│   └── providers/       # App providers and context
├── features/
│   ├── auth/            # Authentication features
│   ├── attendance/      # Attendance tracking
│   ├── leave/           # Leave management
│   ├── businessCard/    # Business card features
│   └── profile/         # User profile management
├── shared/
│   ├── ui/              # Reusable UI components
│   ├── api/             # API utilities
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   └── types/           # TypeScript type definitions
└── assets/              # Static assets
```

## Features

- 🔐 **Authentication**: Secure login system
- 📊 **Attendance**: Track employee attendance
- 📝 **Leave Management**: Request and approve leave
- 💼 **Business Cards**: Digital business card management
- 👤 **Profile**: User profile management

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier

## Git Hooks

This project uses Husky and lint-staged to ensure code quality:

- Pre-commit: Runs lint-staged to lint and format staged files
- Pre-push: Runs tests and build checks

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run the linter and formatter
5. Commit your changes (pre-commit hooks will run automatically)
6. Push to your branch
7. Create a pull request

## License

This project is licensed under the MIT License.

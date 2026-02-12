# StayWell Booking

A modern hospital booking and management system built with React and TypeScript. StayWell Booking provides a comprehensive platform for managing hospital departments, doctors, patient reviews, and appointments.

## Features

- 🏥 **Department Management** - Browse and manage hospital departments
- 👨‍⚕️ **Doctor Directory** - View and search for doctors by specialty
- 📅 **Appointment Booking** - Easy-to-use booking system for patients
- ⭐ **Reviews & Ratings** - Patient feedback and doctor reviews
- 📊 **Dashboard** - Administrative dashboard for managing the system
- 🎨 **Modern UI** - Clean and responsive interface built with shadcn-ui

## Tech Stack

This project is built with modern web technologies:

- **[Vite](https://vitejs.dev/)** - Fast build tool and dev server
- **[React 18](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[React Router](https://reactrouter.com/)** - Client-side routing
- **[shadcn-ui](https://ui.shadcn.com/)** - Beautiful, accessible UI components
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com/)** - Unstyled, accessible components
- **[TanStack Query](https://tanstack.com/query)** - Data fetching and state management
- **[React Hook Form](https://react-hook-form.com/)** - Form validation
- **[Zod](https://zod.dev/)** - Schema validation
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd staywell-booking-main

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
staywell-booking-main/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   │   ├── Index.tsx       # Home page
│   │   ├── Dashboard.tsx   # Admin dashboard
│   │   ├── Departments.tsx # Departments listing
│   │   ├── Doctors.tsx     # Doctors directory
│   │   └── Reviews.tsx     # Patient reviews
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── data/           # Static data and constants
│   └── App.tsx         # Main application component
├── public/             # Static assets
└── package.json        # Project dependencies
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

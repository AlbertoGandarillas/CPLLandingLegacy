# CPL Landing Pages

A Next.js application for managing Credit for Prior Learning landing pages.

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- SQL Server (2019 or higher)
- SQL Server Configuration Manager
- Git

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/AlbertoGandarillas/CPLLandingPages.git
cd CPLLandingPages
```

### 2. Environment Setup

Update the following environment files:

#### `.env`
```env
# Database Configuration
DATABASE_URL="sqlserver://localhost:1433;database=YourDatabaseName;user=YourUsername;password=YourPassword;trustServerCertificate=true"
```

### 3. SQL Server Configuration

1. Open SQL Server Configuration Manager
2. Navigate to SQL Server Network Configuration
3. Enable TCP/IP protocol
4. Ensure port 1433 is enabled and not blocked by firewall
5. Restart SQL Server service

### 4. Install Dependencies

```bash
npm install
# or
yarn install
```

### 5. Database Setup

1. Generate Prisma client:
```bash
npx prisma generate
```

### 6. Start the Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
# CPL Landing Pages

[Previous content remains the same until Project Structure section]

## Project Structure

```plaintext
src/
├── app/                    # Next.js App Router directory
├── components/            # React components
│   ├── chancellor/       # College-specific components
│   ├── shared/           # Shared components
│   └── ui/               # Base UI components
├── contexts/             # React contexts
├── hooks/                # Custom React hooks
├── services/             # Service layer
├── types/                # TypeScript types
└── utils/                # Utility functions
```

[Rest of the README remains the same]

### Directory Descriptions

#### `app/`
The main application directory using Next.js App Router. Contains:
- API routes for backend functionality
- Page components and layouts
- Route handlers and middleware
- Server-side components and data fetching

#### `components/`
Contains all React components organized by their purpose:
- **chancellor/**: Components specific to college administration
  - Dashboard components
  - College-specific UI elements
  - Administrative tools
- **shared/**: Reusable components used across the application
  - Common UI elements
  - Layout components
  - Feature-specific components
- **ui/**: Base UI components and design system
  - Form elements
  - Navigation components
  - Modal and dialog components
  - Data display components

#### `contexts/`
React Context providers for global state management:
- Application-wide state
- Theme management
- User preferences
- College settings

#### `hooks/`
Custom React hooks for reusable logic:
- Data fetching
- State management
- UI interactions
- Analytics tracking
- Form handling

#### `services/`
External service integrations and business logic:
- API communication
- Analytics services
- Email services
- Authentication services
- Data processing

#### `types/`
TypeScript type definitions and interfaces:
- API response types
- Component props
- State types
- Utility types

#### `utils/`
Helper functions and utilities:
- Data formatting
- Validation
- API helpers
- Common calculations
- Date handling

```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

# Theory of Change Application

A modern, responsive web application for creating and managing Theory of Change frameworks. Built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Interactive Form Builder**: Create comprehensive Theory of Change documents
- **Real-time Validation**: Built-in validation for all form fields
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Data Export**: Save and export your Theory of Change data as JSON
- **Clean Architecture**: Production-ready code with proper error handling

## 🏗️ Architecture

### Project Structure

```
src/
├── components/           # React components
│   ├── AssumptionsTable/ # Assumptions management
│   ├── ZoneCards/        # Theory of Change cards
│   └── globals/          # Shared components
├── types/               # TypeScript type definitions
├── constants/           # Application constants
├── utils/              # Utility functions
├── hooks/              # Custom React hooks
└── App.tsx             # Main application component
```

### Key Components

- **App.tsx**: Main application with state management
- **SaveButton**: Handles data saving with SweetAlert modal
- **ZoneCard**: Reusable card component with overflow detection
- **ErrorBoundary**: Global error handling
- **Custom Hooks**: Reusable logic for overflow detection and form state

## 🛠️ Technologies

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **SweetAlert2**: Beautiful modal dialogs
- **Framer Motion**: Smooth animations
- **Lucide React**: Modern icon library

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🎯 Usage

1. **Fill out the form**: Complete all required fields
2. **Add outcomes**: Create direct, indirect, and ultimate outcomes
3. **Save data**: Click the save button to export your Theory of Change
4. **Reset form**: The form automatically resets after saving

## 🔧 Development

### Code Quality

- **TypeScript**: Full type safety
- **ESLint**: Code linting and formatting
- **Error Boundaries**: Graceful error handling
- **Performance**: Optimized with React.memo and useCallback

### Best Practices

- **Clean Architecture**: Separation of concerns
- **Reusable Components**: DRY principle
- **Custom Hooks**: Logic separation
- **Constants**: Centralized configuration
- **Validation**: Input sanitization and validation

## 📱 Responsive Design

The application is fully responsive and works on:

- Desktop computers
- Tablets
- Mobile phones

## 🚀 Production Ready

This application is production-ready with:

- ✅ Error handling
- ✅ Input validation
- ✅ Performance optimization
- ✅ Clean code architecture
- ✅ TypeScript type safety
- ✅ Responsive design
- ✅ Accessibility features

## 📄 License

This project is licensed under the MIT License.

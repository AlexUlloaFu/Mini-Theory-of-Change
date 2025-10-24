# Architecture Documentation

## 🏗️ Clean Architecture Implementation

This Theory of Change application follows clean architecture principles for maintainability, scalability, and production readiness.

## 📁 Project Structure

```
src/
├── components/              # React Components
│   ├── AssumptionsTable/   # Assumptions management
│   ├── ZoneCards/          # Theory of Change cards
│   ├── globals/            # Shared components
│   ├── ErrorBoundary.tsx   # Error handling
│   ├── ReasonInput.tsx     # Reason input component
│   ├── SaveButton.tsx      # Save functionality
│   └── TagInput.tsx         # Tag input component
├── types/                  # TypeScript Definitions
│   └── index.ts            # All type definitions
├── constants/              # Application Constants
│   └── index.ts            # UI and form constants
├── utils/                  # Utility Functions
│   ├── index.ts            # General utilities
│   └── validation.ts       # Validation logic
├── hooks/                  # Custom React Hooks
│   └── index.ts            # Reusable hooks
├── App.tsx                 # Main Application
├── main.tsx               # Application Entry Point
└── App.css                # Global Styles
```

## 🎯 Design Principles

### 1. Separation of Concerns

- **Components**: UI logic only
- **Hooks**: Reusable business logic
- **Utils**: Pure functions
- **Types**: Type definitions
- **Constants**: Configuration values

### 2. Single Responsibility Principle

- Each component has one clear purpose
- Hooks encapsulate specific functionality
- Utils contain pure functions
- Types define data structures

### 3. DRY (Don't Repeat Yourself)

- Reusable components
- Custom hooks for common logic
- Centralized constants
- Shared utilities

### 4. Type Safety

- Full TypeScript implementation
- Strict type checking
- Interface definitions
- Generic types where appropriate

## 🔧 Key Components

### App.tsx

- **Purpose**: Main application component
- **Responsibilities**: State management, data flow
- **Patterns**: Custom hooks, useCallback optimization

### SaveButton.tsx

- **Purpose**: Data persistence and export
- **Features**: SweetAlert modal, JSON export
- **Optimizations**: React.memo, memoized callbacks

### ZoneCard.tsx

- **Purpose**: Reusable card container
- **Features**: Overflow detection, scroll management
- **Hooks**: Custom overflow detection hook

### ErrorBoundary.tsx

- **Purpose**: Global error handling
- **Features**: Graceful error recovery
- **Pattern**: Class component for error boundaries

## 🎨 Custom Hooks

### useOverflowDetection

- **Purpose**: Detects content overflow in cards
- **Features**: ResizeObserver, MutationObserver
- **Returns**: Overflow state, scroll controls

### useFormState

- **Purpose**: Manages form state with reset capability
- **Features**: Dirty state tracking, reset functionality
- **Returns**: Value, dirty state, update/reset functions

### useListOperations

- **Purpose**: CRUD operations for list items
- **Features**: Add, update, delete, clear operations
- **Returns**: Items, operations, selection state

## 🛡️ Error Handling

### ErrorBoundary

- Catches JavaScript errors in component tree
- Displays fallback UI
- Logs errors for debugging

### Validation

- Input sanitization
- Form validation
- Type checking
- XSS prevention

## ⚡ Performance Optimizations

### React.memo

- Prevents unnecessary re-renders
- Applied to all components
- Optimized prop comparisons

### useCallback

- Memoizes function references
- Prevents child re-renders
- Applied to event handlers

### Custom Hooks

- Encapsulates complex logic
- Reusable across components
- Optimized with useCallback

## 📊 Data Flow

1. **User Input** → Component State
2. **Component State** → Parent State (via onChange)
3. **Parent State** → Consolidated Data
4. **Save Action** → JSON Export + Reset

## 🔒 Security

### Input Sanitization

- XSS prevention
- Script tag removal
- Attribute sanitization

### Validation

- Type checking
- Length validation
- Required field validation

## 🚀 Production Readiness

### Code Quality

- ✅ TypeScript strict mode
- ✅ ESLint configuration
- ✅ Error boundaries
- ✅ Performance optimization

### Architecture

- ✅ Clean separation of concerns
- ✅ Reusable components
- ✅ Custom hooks
- ✅ Centralized constants

### User Experience

- ✅ Responsive design
- ✅ Error handling
- ✅ Loading states
- ✅ Accessibility features

## 📈 Scalability

### Component Structure

- Modular components
- Reusable patterns
- Clear interfaces
- Consistent naming

### State Management

- Local component state
- Prop drilling minimized
- Custom hooks for logic
- Centralized data flow

### Performance

- Memoization strategies
- Lazy loading ready
- Bundle optimization
- Runtime optimization

This architecture ensures the application is maintainable, scalable, and production-ready while following React and TypeScript best practices.

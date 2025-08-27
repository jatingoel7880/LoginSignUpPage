# React Login & SignUp Application

A modern, responsive React application with Login and SignUp functionality, built using React hooks, React Router, and custom validation.

## Features

- **Login Screen**: Clean and modern login interface
- **SignUp Screen**: Comprehensive registration form with validation
- **Responsive Design**: Works perfectly on all device sizes
- **Form Validation**: Real-time validation with error messages
- **Password Toggle**: Show/hide password functionality
- **Routing**: Seamless navigation between screens
- **Reusable Components**: Modular component architecture

## Validation Rules

### Name
- Only alphabets and spaces allowed
- Minimum 2 characters required

### Username
- Alphanumeric and special characters allowed
- Minimum 3 characters required

### Password
- Alphanumeric and special characters allowed
- Minimum 6 characters required
- Cannot be same as username

### Confirm Password
- Must match the password exactly

### Email
- Must be a valid email format (Google email compatible)

### Phone
- Country code and phone number format
- Example: +91 9876543210

## Technologies Used

- **React 19** - Modern React with hooks
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with animations
- **ES6+** - Modern JavaScript features

## Project Structure

```
src/
├── components/
│   ├── InputField.jsx      # Reusable input component
│   ├── Button.jsx          # Reusable button component
│   ├── Login.jsx           # Login screen component
│   ├── SignUp.jsx          # SignUp screen component
├── styles/
├── components/
│   ├── InputField.css
│   ├── Button.css
│   ├── Login.css
│   └── SignUp.css
├── utils/
│   └── validation.js       # Validation utility functions
├── App.jsx                 # Main app with routing
├── App.css                 # Global styles
├── main.jsx                # App entry point
└── index.css               # Base styles
```

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-app
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

1. **Login Screen**: Enter username and password to sign in
2. **SignUp Screen**: Fill in all required fields to create an account
3. **Navigation**: Click "SignUp" on login screen to navigate to registration
4. **Form Submission**: After successful signup, you'll be redirected to login

## Component Features

### InputField Component
- Supports different input types (text, email, password)
- Password visibility toggle
- Error message display
- Required field indicators
- Responsive design

### Button Component
- Multiple variants (primary, secondary)
- Hover and active states
- Disabled state support
- Responsive sizing

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- React team for the amazing framework
- Vite team for the fast build tool
- React Router team for routing solution

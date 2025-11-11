# Nya.chat Frontend

A modern, responsive WhatsApp Web client built with React, TypeScript, and Vite.

## Features

- 💬 Real-time messaging
- 🎨 Beautiful UI with glassmorphism design
- 🌓 Dark/Light theme support
- 📱 Responsive design
- 🔔 Real-time notifications
- 🔄 Auto-sync with backend
- ⚡ Fast and optimized with Vite
- 🎯 TypeScript for type safety
- 🎭 Smooth animations with Framer Motion

## Prerequisites

- Node.js 18.x or higher
- npm or yarn

## Installation

1. Navigate to the client directory:
```
cd client
npm install
```

2. Create a `.env` file in the client directory:
```
VITE_API_BASE_URL=http://192.168.1.72:3080
VITE_WS_URL=http://192.168.1.72:3080
```

## Running the Application

### Development Mode
```
npm run dev
```
The app will be available at `http://localhost:5173`

### Build for Production
```
npm run build
```

### Preview Production Build
```
npm run preview
```

## Project Structure

```
client/
├── src/
│   ├── assets/          # Static assets
│   ├── components/      # React components
│   │   ├── auth/        # Authentication components
│   │   ├── chat/        # Chat-related components
│   │   ├── common/      # Reusable components
│   │   └── layout/      # Layout components
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   ├── services/        # API services
│   ├── store/           # State management (Zustand)
│   ├── styles/          # Global styles
│   ├── types/           # TypeScript types
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── public/              # Public assets
├── .env                 # Environment variables
├── package.json
├── vite.config.ts       # Vite configuration
└── tsconfig.json        # TypeScript configuration
```

## Key Features Explained

### Authentication
- JWT-based authentication
- Persistent login with localStorage
- Protected routes

### Real-time Messaging
- WebSocket connection for instant updates
- Message delivery status (sent, delivered, read)
- Read receipts
- Typing indicators support

### Session Management
- Create multiple WhatsApp sessions
- QR code scanning for authentication
- Session restoration on page reload
- Auto-reconnect on connection loss

### Chat Features
- Search chats
- Unread message counts
- Last message preview
- Message timestamps
- Group chat support

### UI/UX
- Collapsible sidebar
- Smooth animations
- Loading states
- Error handling with toast notifications
- Responsive design (mobile, tablet, desktop)

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Zustand** - State management
- **Socket.IO Client** - WebSocket connection
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **React Router** - Routing
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **TailwindCSS** - Utility-first CSS

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code with ESLint

## Environment Variables

- `VITE_API_BASE_URL` - Backend API URL
- `VITE_WS_URL` - WebSocket server URL

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Development Tips

1. Keep the backend running while developing
2. Use React DevTools for debugging
3. Check browser console for WebSocket events
4. Use network tab to debug API calls

## Troubleshooting

### WebSocket not connecting
- Check if backend is running
- Verify `VITE_WS_URL` in `.env`
- Check browser console for errors

### Messages not appearing
- Ensure session is active
- Check if WebSocket is connected
- Verify backend logs

### Session not restoring
- Check if `.wwebjs_auth/` directory exists in backend
- Verify session exists in database
- Check backend logs for errors

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
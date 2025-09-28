# ParlayParty 🏈⚡

A social sports betting platform that makes watching sports more engaging for friend groups. ParlayParty allows users to track their parlay bets together in real-time, compete on leaderboards, and predict the outcomes of each other's high-stakes plays.

## 🎯 Core Concept

ParlayParty features a unique **game simulation engine** that generates realistic, play-by-play sports narratives instead of relying on external live data feeds. When users place bets on games, the backend creates complete, exciting game stories that are "broadcast" over time, creating a shared, synchronized experience for every user in a party.

## ✨ Key Features

### 🎮 Game Simulation Engine
- **AI-Powered Play-by-Play**: Uses OpenAI GPT-4 to generate realistic NFL game simulations
- **Real-Time Updates**: Live stat tracking and game progression every 800ms
- **Dynamic Storytelling**: Creates exciting "Clutch Time" moments and dramatic finishes

### 👥 Social Features
- **Parties**: Create or join social groups to share parlays with friends
- **Live Leaderboards**: Compete with friends in real-time scoring
- **Prophet Polls**: Predict outcomes during clutch moments for bonus points
- **Action Channel**: Live feed of relevant plays and game events

### 🎯 Betting Features
- **Pick of the Day**: Daily single-leg prop bets with streak tracking
- **Parlay of the Day**: Tail or fade friends' parlays once per day
- **Live Leg Tracking**: Real-time stat counters for player props
- **Clutch Time Detection**: Automatic detection when props are within 80% of their line

### 📱 Mobile Experience
- **React Native**: Built with Expo for cross-platform compatibility
- **Real-Time Sync**: All users see the same game progression simultaneously
- **Intuitive UI**: Clean, modern interface optimized for mobile betting

## 🏗️ Architecture

### Frontend (React Native)
- **Framework**: React Native with Expo
- **Navigation**: React Navigation with bottom tabs and stack navigator
- **State Management**: Custom React Context (`AppStore`)
- **UI Components**: Custom component library with shadcn/ui inspiration

### Backend (Node.js)
- **Framework**: Express.js
- **Database**: 
  - Supabase (PostgreSQL) for main data
  - SQLite3 for local development
- **Authentication**: JWT tokens with Supabase Auth
- **AI Integration**: OpenAI API for game script generation

### Key Services
- **Game Simulation Service**: Generates realistic play-by-play data
- **Supabase API**: Handles user authentication and data persistence
- **Party Management**: User groups and social features
- **Real-Time Updates**: Live stat tracking and UI updates

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo CLI
- Supabase account
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ParlayParty
   ```

2. **Install dependencies**
   ```bash
   # Root dependencies
   npm install
   
   # Backend dependencies
   cd backend
   npm install
   
   # Native app dependencies
   cd ../native
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment files
   cp .env.example .env
   
   # Add your Supabase credentials
   # Add your OpenAI API key
   ```

4. **Database Setup**
   ```bash
   # Follow SUPABASE_SETUP.md for database configuration
   # Run database migrations
   ```

5. **Start Development Servers**
   ```bash
   # Terminal 1: Start backend
   cd backend
   npm run dev
   
   # Terminal 2: Start Expo development server
   cd native
   npx expo start --tunnel
   ```

6. **Run on Device**
   - Install Expo Go on your mobile device
   - Scan the QR code from the Expo development server
   - Use tunnel mode for testing on physical devices

## 📁 Project Structure

```
ParlayParty/
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/    # Authentication middleware
│   │   └── database/      # Database initialization
│   └── package.json
├── native/                 # React Native mobile app
│   ├── src/
│   │   ├── screens/       # App screens
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API services
│   │   ├── store/         # State management
│   │   └── navigation/    # Navigation setup
│   └── App.tsx
├── src/                    # Web version (Next.js)
└── README.md
```

## 🎮 How It Works

### 1. Game Simulation Flow
1. User clicks "Game Simulation" button
2. System randomly selects two NFL teams and creates player props
3. OpenAI generates a realistic play-by-play script
4. Frontend processes plays every 800ms, updating stats in real-time
5. Game concludes with final prop outcomes (CASH!/CHALK!)

### 2. Social Features
- **Parties**: Users create or join groups to compete together
- **Leaderboards**: Real-time scoring based on correct predictions
- **Prophet Polls**: During clutch moments, users predict prop outcomes
- **Points System**: Correct predictions earn points, incorrect ones lose points

### 3. Daily Features
- **Pick of the Day**: Single prop bet with streak tracking
- **Parlay of the Day**: Tail or fade friends' parlays once per day

## 🔧 Configuration

### Environment Variables
```env
# Supabase
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Backend
PORT=3001
JWT_SECRET=your_jwt_secret
```

### Database Schema
- **Users**: Authentication and profile data
- **Parties**: Social groups and settings
- **Party Members**: User-party relationships with scores
- **Polls**: Prophet poll votes and outcomes
- **Events**: Action channel events and game data

## 🧪 Testing

### Game Simulation Testing
- Use the "Game Simulation" button in the Board tab
- Monitor real-time stat updates in Live Legs
- Test clutch time detection in Q4
- Verify Prophet Poll functionality

### Social Features Testing
- Create and join parties
- Test leaderboard updates
- Verify point calculations
- Test daily features (Pick/Parlay of the Day)

## 🚀 Deployment

### Backend Deployment
- Deploy to cloud provider (AWS, Heroku, etc.)
- Configure environment variables
- Set up database connections
- Enable CORS for mobile app

### Mobile App Deployment
- Build with Expo Application Services (EAS)
- Configure app store credentials
- Test on physical devices
- Submit to app stores

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Future Enhancements

- **Live Sports Integration**: Real-time data feeds when available
- **More Sports**: NBA, MLB, NHL support
- **Advanced Analytics**: Detailed performance metrics
- **Social Features**: Chat, reactions, sharing
- **Monetization**: Premium features and subscriptions

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation in `/docs`
- Review the setup guides (SUPABASE_SETUP.md, DATABASE_SETUP.md)

---

**Built with ❤️ for sports fans who love the thrill of the game**

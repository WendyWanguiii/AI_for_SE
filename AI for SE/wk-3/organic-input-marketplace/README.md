# Organic Input Marketplace - Land ReGen Hackathon MVP

A comprehensive platform connecting farmers with verified suppliers of compost, biofertilizers, natural pest control, and regenerative tools. Built with AI-powered recommendations, soil analysis, and impact tracking.

## 🌱 Features

### For Farmers
- **AI Input Match Engine**: Get personalized recommendations based on soil tests, crop plans, and soil photos
- **Soil Health Analysis**: Upload soil tests and photos for AI-powered analysis
- **Product Discovery**: Browse verified organic inputs with detailed filtering
- **Impact Tracking**: Monitor soil health improvements and yield estimates over time
- **AI Chatbot**: Conversational assistant powered by Claude.ai for farming guidance

### For Suppliers
- **Product Management**: List and manage organic input products
- **Delivery Zone Mapping**: Set delivery areas using interactive maps
- **Order Management**: Receive and process farmer requests
- **Analytics Dashboard**: Track sales and performance metrics
- **Verification System**: Build trust through certification display

### Core Technologies
- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **AI/ML**: Claude.ai for chatbot and recommendations
- **Geospatial**: PostGIS for delivery zones and mapping
- **Deployment**: Vercel for frontend, Supabase for backend

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- Anthropic API key (for Claude.ai)

### 1. Clone and Install
```bash
git clone <repository-url>
cd organic-input-marketplace
npm install
```

### 2. Environment Setup
Create `.env.local` with your credentials:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Claude AI Configuration
ANTHROPIC_API_KEY=your_anthropic_api_key

# Optional: Additional APIs
GOOGLE_VISION_API_KEY=your_google_vision_api_key
SENTINEL_API_KEY=your_sentinel_api_key
```

### 3. Database Setup
1. Create a new Supabase project
2. Run the schema and seed scripts:
```bash
# In Supabase SQL Editor, run:
# 1. supabase/schema.sql - Creates all tables and functions
# 2. supabase/seed.sql - Populates with demo data
```

### 4. Start Development
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📊 Demo Data

The application comes pre-loaded with:
- **10 Farmers** with soil test data and profiles
- **5 Verified Suppliers** across different regions
- **25 Products** (compost, biofertilizers, biopesticides, tools)
- **40 Reviews** with ratings and photos
- **Sample Orders** and impact tracking data

### Demo Accounts
- **Farmer**: `john.smith@example.com` / `password123`
- **Supplier**: `contact@greenearthcompost.com` / `password123`

## 🏗️ Architecture

### Database Schema
```
users (auth + profile data)
├── suppliers (business info, delivery zones)
├── products (inventory, pricing, soil targets)
├── orders (farmer requests to suppliers)
├── soil_tests (lab results, field data)
├── reviews (product ratings, photos)
└── impact_logs (soil health tracking)
```

### AI Integration
- **Match Engine**: Rule-based scoring + ML recommendations
- **Claude.ai Chatbot**: Conversational recommendations and guidance
- **Soil Photo Analysis**: Vision API integration for texture/health assessment
- **Impact Prediction**: Forecasting soil health improvements

### Key Components
- **Authentication**: Supabase Auth with role-based access
- **Recommendation Engine**: Multi-factor scoring algorithm
- **GIS Integration**: PostGIS for spatial queries and mapping
- **Real-time Updates**: Supabase subscriptions for live data

## 🎯 Hackathon Demo Flow

### 5-Minute Demo Script
1. **Login as Farmer** → Show dashboard with soil tests and recommendations
2. **AI Chatbot** → Ask "What should I apply to my maize field?" → Show Claude.ai response with product recommendations
3. **Product Browse** → Filter by category, view supplier info and delivery zones
4. **Place Order** → Request quote for recommended product
5. **Supplier View** → Switch to supplier account, show incoming order
6. **Impact Tracker** → Display soil health improvements over time
7. **Reviews** → Show community feedback with photos

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js app router pages
├── components/          # Reusable UI components
│   ├── auth/           # Authentication forms
│   ├── chat/           # AI chatbot interface
│   └── layout/         # Dashboard layout
├── lib/                # Core business logic
│   ├── supabase.ts     # Database client and types
│   ├── matchEngine.ts  # AI recommendation engine
│   └── claude.ts       # Claude.ai integration
└── contexts/           # React context providers
```

### Key Features Implementation

#### AI Match Engine
- Multi-factor scoring: soil compatibility, supplier rating, price, delivery
- Rule-based filtering with ML-enhanced ranking
- Real-time recommendation updates

#### Soil Health Analysis
- Comprehensive soil test interpretation
- Photo-based texture and health assessment
- Trend analysis and improvement tracking

#### Geospatial Features
- Interactive delivery zone mapping
- Distance-based product filtering
- Farm location visualization

## 🚀 Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Supabase Setup
1. Create production Supabase project
2. Run schema and seed scripts in production
3. Configure Row Level Security policies
4. Set up Edge Functions for advanced features

## 📈 Future Enhancements

### Phase 2 Features
- **Payment Integration**: Stripe/payment processing
- **Mobile App**: React Native for field use
- **Advanced Analytics**: ML-powered insights
- **Supply Chain Tracking**: Product origin verification
- **Carbon Footprint**: Sustainability metrics

### Scaling Considerations
- **Microservices**: Separate recommendation engine service
- **Caching**: Redis for frequently accessed data
- **CDN**: Image optimization and global delivery
- **Monitoring**: Application performance tracking

## 🤝 Contributing

This is a hackathon MVP. For production deployment:
1. Add comprehensive error handling
2. Implement proper logging and monitoring
3. Add unit and integration tests
4. Optimize database queries and indexing
5. Implement proper security measures

## 📄 License

Built for Land ReGen Hackathon 2024. This is a demonstration MVP showcasing sustainable agriculture technology.

## 🏆 Hackathon Goals Achieved

✅ **End-to-end prototype** with farmer and supplier workflows  
✅ **AI-powered recommendations** using Claude.ai  
✅ **Soil photo analysis** integration  
✅ **Real-time chat interface** for agricultural guidance  
✅ **Impact tracking** with soil health metrics  
✅ **Deployed and hostable** on Vercel + Supabase  
✅ **Comprehensive demo data** for 5-minute presentation  
✅ **Modern tech stack** with best practices  

---

**Built in 5 days for the Land ReGen Hackathon** 🌱

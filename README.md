# 🚀 
AstraForge Studio

AI Image Generator - Professional Edition

> Transform your images into stunning artistic creations using AI-powered image generation

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node.js](https://img.shields.io/badge/node-18%2B-brightgreen)
![React](https://img.shields.io/badge/React-19.2.4-blue)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the App](#-running-the-app)
- [Usage Guide](#-usage-guide)
- [API Documentation](#-api-documentation)
- [Performance & Optimization](#-performance--optimization)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎨 Image Generation
- **6 Artistic Styles**: Realistic, Artistic, Cinematic, Fantasy, Minimal, Vintage
- **AI-Powered Transformation**: Uses Google Gemini Imagen API for professional results
- **Batch Generation**: Create 3 variations in a single request
- **Custom Prompts**: Add detailed descriptions to enhance generation quality
- **Real-time Processing**: Fast image generation with visual feedback

### 📸 Upload & Management
- **Drag-and-Drop Upload**: Intuitive file upload interface
- **Image Preview**: Instant preview of uploaded images
- **Quick Download**: One-click image download in PNG format
- **Easy Sharing**: Native web share API integration
- **Multiple Format Support**: JPG, PNG, WebP compatibility

### 📋 Template System
- **8 Pre-Built Templates**: Luxury Watch, Fashion, Interior, Food, Landscape, Beach, Portrait, Coffee
- **One-Click Generation**: Auto-fill style and prompt from templates
- **Professional Presets**: Curated prompts for consistent quality
- **Easy Customization**: Modify styles and prompts after template selection

### 🏠 Additional Pages
- **Home**: Eye-catching landing page with feature highlights
- **Templates**: Browse and explore 10+ premium templates with previews
- **Showcase**: View 10 showcase projects with filtering and sorting
- **Pricing**: Transparent pricing plans with feature comparison
- **Upload & Generate**: Main image generation hub with templates

### 🎯 User Experience
- **Dark Modern UI**: Professional dark theme with gradient accents
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Polished transitions and interactions
- **Visual Feedback**: Loading states, success messages, error handling
- **Premium Look**: Glassmorphism, gradients, and modern styling

---

## 🛠 Tech Stack

### Frontend
- **React** 19.2.4 - UI library with hooks
- **React Router** - Client-side routing
- **Tailwind CSS** 3.4.17 - Utility-first CSS framework
- **Vite** - Lightning-fast build tool
- **JavaScript ES6+** - Modern JavaScript

### Backend
- **Node.js** 18+ - JavaScript runtime
- **Express.js** - Web framework
- **Google Generative AI SDK** - Gemini Imagen API integration
- **CORS** - Cross-Origin Resource Sharing

### Deployment Ready
- **Environment Variables** - Secure configuration
- **Error Handling** - Comprehensive error management
- **Rate Limiting** - Built-in API rate limiting
- **Prompt Enhancement** - Automatic prompt optimization

---

## 📁 Project Structure

```
AI IMAGE GENERATOR/
├── client/                          # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── RootLayout.jsx       # Main layout with navbar
│   │   │   └── ...
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Landing page
│   │   │   ├── Templates.jsx        # Template showcase
│   │   │   ├── Showcase.jsx         # Project showcase
│   │   │   ├── Pricing.jsx          # Pricing plans
│   │   │   └── UploadGenerate.jsx   # Main generator (NEW)
│   │   ├── App.jsx                  # Main app component
│   │   ├── App.css                  # Global styles
│   │   ├── index.css                # Base styles
│   │   └── main.jsx                 # Entry point
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── server/                          # Backend (Express.js)
│   ├── server.js                    # Main server file
│   ├── .env.example                 # Environment template
│   └── package.json
│
├── README.md                        # Documentation
└── package.json                     # Root package file
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm** v9.0.0 or higher (comes with Node.js)
- **Git** (optional, for version control)
- **Google Gemini API Key** ([Get API Key](https://ai.google.dev/))

**Verify Installation:**
```bash
node --version    # Should show v18+
npm --version     # Should show v9+
```

---

## 🚀 Installation

### Step 1: Clone/Extract the Project
```bash
cd "AI IMAGE GENERATOR"
```

### Step 2: Install Frontend Dependencies
```bash
cd client
npm install
```

This installs:
- React 19.2.4
- React Router
- Tailwind CSS
- Vite and related tools

### Step 3: Install Backend Dependencies
```bash
cd ../server
npm install
```

This installs:
- Express.js
- Google Generative AI SDK
- CORS and other utilities

**Total installation time:** ~2-3 minutes

---

## ⚙️ Configuration

### Step 1: Get Google API Key
1. Visit [Google AI Studio](https://ai.google.dev/)
2. Click "Get API Key"
3. Create a new API key in your Google Cloud project
4. Copy the API key

### Step 2: Setup Environment Variables
```bash
cd server
cp .env.example .env
```

Edit `.env` file:
```env
GEMINI_API_KEY=your_api_key_here
PORT=4000
NODE_ENV=development
```

### Step 3: Frontend Configuration
The frontend is pre-configured to connect to `http://localhost:4000/api` via Vite proxy.

**If you need to change the backend URL**, edit `client/vite.config.js`:
```javascript
proxy: {
  '/api': 'http://your-backend-url:4000'
}
```

---

## 🎯 Running the App

### Development Mode

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Expected output:
```
Server is running on http://localhost:4000
API ready at http://localhost:4000/api
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Expected output:
```
VITE v... ready in ... ms

➜  Local:   http://localhost:5173/
```

### Production Build

**Frontend:**
```bash
cd client
npm run build
npm run preview
```

**Backend:**
```bash
cd server
npm start
```

### Docker (Optional)
```bash
docker-compose up --build
```

---

## 📖 Usage Guide

### 1. **Home Page**
- Overview of features
- Key benefits and highlights
- Call-to-action to start generating

### 2. **Upload & Generate (Main Feature)**
1. Upload an image (drag-and-drop or click)
2. Choose a template OR select a style manually
3. Add custom details (optional)
4. Click "Generate Variations"
5. Download or share your results

### 3. **Template System**
- 8 professional templates ready to use
- Each template comes with pre-optimized prompts
- Supports all 6 artistic styles
- Perfect for quick professional results

### 4. **Templates Gallery**
- Browse 10 premium templates
- See preview images for each
- Filter by category
- Learn what each template offers

### 5. **Showcase Page**
- View 10 completed projects
- Filter by category
- Sort by popularity or date
- See real-world examples

### 6. **Pricing Page**
- 3 pricing tiers
- Feature comparison
- FAQ section
- Transparent pricing

---

## 🔌 API Documentation

### Image Generation Endpoint
```http
POST /api/generate
```

**Request:**
```json
{
  "imageData": "data:image/png;base64,...",
  "style": "cinematic",
  "prompt": "add sunset lighting",
  "quantity": 3
}
```

**Response:**
```json
{
  "success": true,
  "images": [
    { "url": "generated-1-url", "style": "cinematic" },
    { "url": "generated-2-url", "style": "cinematic" },
    { "url": "generated-3-url", "style": "cinematic" }
  ],
  "processingTime": 2500
}
```

**Supported Styles:**
- `realistic` - HD quality photos
- `artistic` - Painted, creative looks
- `cinematic` - Movie-like quality
- `fantasy` - Magical, surreal
- `minimal` - Clean, simple
- `vintage` - Retro, classic

---

## ⚡ Performance & Optimization

### Frontend Optimization
- **Code Splitting**: Lazy-loaded routes for faster initial load
- **Image Optimization**: Compressed preview generation
- **CSS**: Tailwind purging unused styles
- **Bundle Size**: ~150KB gzipped

### Backend Optimization
- **Rate Limiting**: 10 requests/minute per IP
- **Prompt Enhancement**: Improves generation quality
- **Caching**: Reduced redundant API calls
- **Response Size**: Optimized JSON payloads

### Load Times
- **First Load**: ~2-3 seconds
- **Image Generation**: ~2-3 seconds
- **Download**: Instant

---

## 🐛 Troubleshooting

### Issue: Backend won't start
**Solution:**
```bash
# Check if port 4000 is in use
lsof -i :4000

# Kill the process
kill -9 <PID>

# Restart backend
npm run dev
```

### Issue: API Key Error
**Solution:**
- Verify API key in `.env` file
- Check API key is valid on Google AI Studio
- Ensure GEMINI_API_KEY is set correctly
- No spaces or quotes around the key

### Issue: CORS Errors
**Solution:**
- Backend must be running on port 4000
- Frontend proxy must point to correct URL
- Check Vite config has correct proxy settings

### Issue: Image Generation Fails
**Solution:**
- Check API quota limits
- Verify image format (JPG, PNG, WebP)
- Check file size (max 20MB recommended)
- Review prompt for inappropriate content

### Issue: Slow Generation
**Solution:**
- Check internet connection
- Reduce batch size (quantity: 1 instead of 3)
- Check API throttling limits
- Clear browser cache

---

## 📊 Features Breakdown

| Feature | Status | Details |
|---------|--------|---------|
| Image Upload | ✅ Active | Drag-drop, click, multiple formats |
| 6 Art Styles | ✅ Active | Realistic, Artistic, Cinematic, Fantasy, Minimal, Vintage |
| Batch Generation | ✅ Active | Create 3 variations per request |
| Template System | ✅ Active | 8 pre-built professional templates |
| Template Gallery | ✅ Active | Browse 10+ template showcase |
| Image Download | ✅ Active | PNG export with custom naming |
| Image Sharing | ✅ Active | Web Share API + clipboard fallback |
| Showcase | ✅ Active | 10 example projects with filters |
| Pricing Pages | ✅ Active | 3 pricing tiers with features |
| Dark Mode UI | ✅ Active | Professional modern theme |
| Responsive Design | ✅ Active | Mobile, tablet, desktop support |

---

## 🚀 Roadmap

- [ ] User authentication & profiles
- [ ] Save favorite generations
- [ ] Advanced prompt editor
- [ ] Batch processing (multiple images)
- [ ] History & previous results
- [ ] API integration for third-party apps
- [ ] Mobile apps (iOS/Android)
- [ ] Payment integration

---

## 📝 Environment Variables

### Backend (.env)
```env
# Required
GEMINI_API_KEY=your_google_api_key

# Optional
PORT=4000
NODE_ENV=development
RATE_LIMIT=10
```

### Frontend (vite.config.js)
```javascript
proxy: {
  '/api': 'http://localhost:4000'
}
```

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💼 Support

- **Documentation**: See README.md
- **Issues**: GitHub Issues
- **Email**: support@aimagegenerator.com
- **Discord**: [Join our community](https://discord.gg/aimagegenerator)

---

## 🎉 Acknowledgments

- **Google Gemini API** - AI image generation
- **React & Vite** - Frontend framework
- **Tailwind CSS** - Styling framework
- **Express.js** - Backend framework

---

**Made with ❤️ by the AI Image Generator Team**

Last Updated: April 2026 | Version 1.0.0

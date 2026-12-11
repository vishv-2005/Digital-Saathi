# Digital Saathi — Quick Start Guide

## Current Status ✅

**Frontend**: ✅ Running on `http://localhost:5173/`  
**Backend**: ⚠️ Needs database setup  
**Features Working**:
- ✅ All UI components (Kids module complete)
- ✅ Markdown rendering for AI responses
- ✅ Voice recognition with auto-submission
- ✅ Text-to-speech playback
- ✅ Offline fallback knowledge base (when backend unavailable)

---

## Option 1: Use Frontend Only (Recommended for Demo)

The Kids AI Assistant has an **offline fallback mode** that works without the backend.

### Steps:
1. Frontend is already running at `http://localhost:5173/`
2. Navigate to Kids section
3. Use AI Assistant — it will use local knowledge base
4. All features work (lessons, games, quizzes, voice)

**What Works Without Backend:**
- ✅ All 8 lessons
- ✅ 4 interactive games
- ✅ 40 quiz questions  
- ✅ Voice recognition & TTS
- ✅ AI Assistant with offline answers
- ✅ Progress tracking (LocalStorage)
- ✅ All UI features

**What Requires Backend:**
- ❌ RAG-based AI answers (uses offline fallback instead)
- ❌ Source citations from database
- ❌ Document search

---

## Option 2: Set Up Backend with PostgreSQL

If you want full RAG capabilities:

### Prerequisites
- PostgreSQL 15+ installed
- pgvector extension installed

### Quick Setup

#### 1. Start PostgreSQL

**Using Docker (Easiest):**
```bash
# From project root
docker compose up -d
```

**Using Local PostgreSQL:**
Ensure PostgreSQL is running on port 5433 (or update `.env` to match your port)

#### 2. Configure Environment

Edit `backend/.env`:
```bash
# Uncomment and configure database URL
DATABASE_URL=postgresql://username:password@localhost:5433/digital_saathi

# Add your Gemini API key
AI_API_KEY=your_gemini_api_key_here

# Keep other settings as is
```

#### 3. Install pgvector Extension

Connect to your database and run:
```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

#### 4. Start Backend

```bash
cd backend
npm install
npm run dev
```

The server will:
- Create tables automatically (migrations)
- Seed knowledge base (ingestion)
- Start on `http://localhost:5000`

#### 5. Verify Backend

Visit: `http://localhost:5000/api/health`

Expected response:
```json
{
  "ok": true,
  "service": "digital-saathi-backend",
  "database": "postgres",
  "aiMode": "configured"
}
```

---

## Option 3: Backend Without Database (Demo Mode)

If you don't want to set up PostgreSQL:

### Steps:

1. Edit `backend/.env`:
```bash
# Leave DATABASE_URL empty
DATABASE_URL=

# Optional: Add Gemini key for better AI responses
AI_API_KEY=your_key_here
```

2. Start backend:
```bash
cd backend
npm run dev
```

**Limitations in Demo Mode:**
- No persistent storage
- No vector search (keyword search only)
- No conversation history
- Reduced answer quality

---

## Common Issues & Solutions

### Issue 1: "Fatal startup error"

**Cause**: Database connection failed  
**Solution**: 
- Option A: Disable database (set `DATABASE_URL=` in `.env`)
- Option B: Fix database connection (check port, credentials)
- Option C: Use frontend-only mode (no backend needed)

### Issue 2: "pgvector extension not found"

**Cause**: PostgreSQL missing pgvector extension  
**Solution**:
```sql
-- Connect to your database
CREATE EXTENSION IF NOT EXISTS vector;
```

### Issue 3: Backend stuck at "running in-memory store mode"

**Cause**: Ingestion service error without database  
**Solution**: 
- Either set up database properly
- Or use frontend-only mode (backend not required for demo)

### Issue 4: Voice recognition not working

**Cause**: Browser doesn't support Web Speech API  
**Solution**: Use Chrome or Edge (Safari doesn't support it)

### Issue 5: Gujarati voice not available

**Cause**: System doesn't have Gujarati language pack  
**Solution**: 
- Windows: Settings → Time & Language → Language → Add Gujarati
- Or accept English/Hindi fallback

---

## Development Workflow

### Frontend Development
```bash
# Terminal 1: Frontend dev server
npm run dev

# Access at http://localhost:5173
# Hot reload enabled
```

### Backend Development
```bash
# Terminal 2: Backend dev server
cd backend
npm run dev

# Access at http://localhost:5000
# Auto-restart on file changes
```

### Full Stack
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd backend
npm run dev

# Terminal 3: PostgreSQL (if using Docker)
docker compose up -d
```

---

## Testing the Implementation

### Test 1: Markdown Rendering

1. Go to Kids → AI Assistant
2. Type: "What is UPI?"
3. Click "Ask"
4. ✅ Check: Response has bold headings, lists, proper formatting

### Test 2: Voice Input with Auto-Submit

1. Click "Speak Question"
2. Say: "How can I identify a fake UPI payment?"
3. ✅ Check: 
   - Interim transcript shows while speaking
   - Complete question appears in input after ~1.8s silence
   - Question auto-submits
   - No manual "Ask" click needed

### Test 3: Automatic Speech Playback

1. Use voice input (Test 2)
2. Wait for AI response
3. ✅ Check:
   - Response displays with Markdown
   - **Audio automatically plays** (en-IN voice)
   - "Speaking" indicator shows
   - Can click "Stop" to interrupt

### Test 4: Manual Text Input (Preserved)

1. **Type** a question manually
2. Click "Ask"
3. ✅ Check:
   - Response displays normally
   - **NO automatic audio** (only manual "Listen" button)
   - All features work as before

---

## Project Structure Quick Reference

```
Digital-Saathi/
├── src/                          # Frontend source
│   ├── features/kids/           # Kids module (complete)
│   ├── components/              # Shared components
│   │   └── MarkdownMessage.jsx  # NEW: Markdown renderer
│   ├── hooks/
│   │   └── useVoiceConversation.js  # Voice state machine
│   └── utils/
│       └── speech.js            # Speech APIs
│
├── backend/                      # Backend source
│   ├── src/
│   │   ├── services/            # Business logic
│   │   │   ├── ai.service.js    # AI orchestration
│   │   │   ├── retrieval.service.js  # RAG search
│   │   │   └── llm.service.js   # Gemini client
│   │   ├── controllers/         # API handlers
│   │   └── routes/              # API routes
│   └── .env                     # Backend config
│
└── docs/
    ├── PROJECT_ARCHITECTURE.md  # Complete tech docs
    ├── VOICE_AND_MARKDOWN_FIXES.md  # Implementation report
    └── TESTING_GUIDE.md         # Test scenarios
```

---

## Key Features Implemented

### ✅ Markdown Rendering
- Rich text formatting in AI responses
- Bold, italic, lists, code blocks
- Safe HTML sanitization
- Citation preservation

### ✅ Voice Recognition
- Multi-segment transcript accumulation
- 1.8-second grace period for natural pauses
- Auto-submission after silence
- Manual stop control
- Duplicate prevention

### ✅ Automatic Speech Playback
- Voice-submitted questions trigger auto-TTS
- Multilingual support (en, hi, gu)
- Visual feedback during speech
- Interrupt capability
- Preserves manual "Listen" button

### ✅ Accessibility
- Keyboard navigation throughout
- Screen reader compatible
- Voice input for hands-free use
- Auto-speech for visually impaired
- WCAG 2.1 compliant

---

## Next Steps

### For Demo/Presentation
✅ **Frontend only** is sufficient!
- All features work with offline fallback
- No backend setup needed
- Perfect for KHOJ exhibition demo

### For Development
1. Set up PostgreSQL + pgvector
2. Configure `.env` with database URL and API keys
3. Run migrations to create tables
4. Start both frontend and backend
5. Test RAG pipeline with real data

### For Production
1. Deploy frontend to Vercel/Netlify
2. Deploy backend to Railway/Render
3. Use managed PostgreSQL (Supabase/Neon)
4. Set up monitoring and logging
5. Configure CORS and rate limiting

---

## Support & Documentation

- **Full Architecture**: See `PROJECT_ARCHITECTURE.md`
- **Implementation Details**: See `VOICE_AND_MARKDOWN_FIXES.md`
- **Testing Guide**: See `TESTING_GUIDE.md`
- **API Reference**: See backend README
- **Frontend README**: See main README.md

---

## Quick Troubleshooting Commands

```bash
# Check if frontend is running
curl http://localhost:5173

# Check if backend is running
curl http://localhost:5000/api/health

# Check PostgreSQL connection
psql -h localhost -p 5433 -U digital_saathi -d digital_saathi

# Rebuild frontend
npm run build

# Restart backend
cd backend
npm run dev

# Check logs
# Frontend: Check browser console (F12)
# Backend: Check terminal output
```

---

**Status**: ✅ Frontend fully functional  
**Recommendation**: Use frontend-only mode for immediate demo  
**Last Updated**: December 10, 2024

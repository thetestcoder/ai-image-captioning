# Image Captioning

A web application that generates captions for uploaded images using AI.

## Screenshots

![Image Captioning App](screenshots/1.png)

## Prerequisites

- Python 3.10+
- Node.js 18+

## Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows
venv\Scripts\activate
# Linux/macOS
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn server:app --reload
```

Backend runs at `http://localhost:8000`

## Frontend

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend runs at `http://localhost:5173`

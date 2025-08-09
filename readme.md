# Project Setup Guide

## Requirements

- Node.js v22+
- Python 3.11+

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/rajput-tarun/research-assistant-agent.git
cd research-assistant-agent
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

#### Environment Configuration
Create a `.env` file in the `backend` directory with the following variables:
```bash
GOOGLE_API_KEY=your-google-api-key
SERPAPI_API_KEY=your-serpapi-api-key
```

### 3. Frontend Setup
```bash
cd frontend
npm i
```

## Running the Application

### Start the Backend
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn main:app --reload
```

### Start the Frontend
```bash
cd frontend
npm run dev
```

After completing the setup steps above, your application should be running with:
- Frontend: Usually available at `http://localhost:3000`
- Backend: Usually available at `http://localhost:8000`

Check your terminal output for the exact URLs.

### New Features
- Stop processing and Export chat as Markdown controls in the chat header.
- Trends analysis tool: ask prompts like "Analyze publication trends for diffusion models" to receive a chart.
- REST endpoints: `GET /health`, `POST /api/query` in addition to WebSocket.

<img src="image/readme/1751483146316.png" alt="Assignment Screenshot" width="100%" />
<img src="image/readme/1751483317142.png" alt="Assignment Screenshot" width="100%" />




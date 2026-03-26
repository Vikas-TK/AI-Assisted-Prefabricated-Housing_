# Structura AI Insights

AI-powered housing recommendation tool for rural and disaster-relief housing in India.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Hugging Face API key

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your key:
```
VITE_HF_API_KEY=hf_your_actual_key_here
```

Get your free API key at: https://huggingface.co/settings/tokens

### 3. Run
```bash
npm run dev
```

App runs at http://localhost:8080

## AI Model Used
Mistral-7B-Instruct-v0.3 via Hugging Face Inference API.
To change the model, edit the `MODEL` constant in `src/pages/Index.tsx`.

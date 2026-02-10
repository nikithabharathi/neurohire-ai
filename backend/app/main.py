import os
import uuid
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from dotenv import load_dotenv

# -----------------------
# Load environment
# -----------------------
load_dotenv()

HF_TOKEN = os.getenv("HF_TOKEN")
if not HF_TOKEN:
    raise RuntimeError("HF_TOKEN not set")

# -----------------------
# Hugging Face Router
# -----------------------
client = OpenAI(
    base_url="https://router.huggingface.co/v1",
    api_key=HF_TOKEN,
)

# -----------------------
# FastAPI app
# -----------------------
app = FastAPI(title="Scam Detection Chatbot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # MVP
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------
# In-memory chat history
# -----------------------
CHAT_HISTORY = {}

# -----------------------
# Health check
# -----------------------
@app.get("/")
def health():
    return {"status": "Backend running"}

# -----------------------
# Scam Detection Chat
# -----------------------
@app.post("/api/scam-detect")
async def scam_detect(request: Request):
    data = await request.json()
    user_text = data.get("text", "").strip()
    session_id = data.get("userId") or str(uuid.uuid4())

    CHAT_HISTORY.setdefault(session_id, [])

    # 🔥 THIS PROMPT IS THE KEY
    system_prompt = (
        "You are an intelligent, friendly chatbot that helps users "
        "understand whether internship or job offers are legitimate or scams.\n\n"
        "How to behave:\n"
        "- Chat naturally and politely.\n"
        "- If information is missing, ASK FOLLOW-UP QUESTIONS.\n"
        "- Do NOT jump to conclusions early.\n"
        "- When you are confident, clearly state your judgement.\n\n"
        "Scam red flags you should watch for:\n"
        "- Asking for money, fees, deposits, registration charges\n"
        "- WhatsApp/Telegram-only communication\n"
        "- Guaranteed placement without interview\n"
        "- Vague company details\n\n"
        "When you decide, include this at the END:\n"
        "Status: <Good | Risky | Scam>\n"
        "Explanation: <short clear reason>\n\n"
        "If you are NOT confident yet, ask clarifying questions "
        "and DO NOT include Status."
    )

    messages = [{"role": "system", "content": system_prompt}]

    # Add chat history
    for msg in CHAT_HISTORY[session_id]:
        messages.append({"role": "user", "content": msg["user"]})
        messages.append({"role": "assistant", "content": msg["bot"]})

    messages.append({"role": "user", "content": user_text})

    response = client.chat.completions.create(
        model="meta-llama/Meta-Llama-3-8B-Instruct",
        messages=messages,
        temperature=0.5,
        max_tokens=400,
    )

    ai_reply = response.choices[0].message.content.strip()

    CHAT_HISTORY[session_id].append({
        "user": user_text,
        "bot": ai_reply
    })

    # Optional parsing (frontend can also just show reply)
    status = None
    explanation = None

    for line in ai_reply.splitlines():
        if line.lower().startswith("status:"):
            status = line.split(":", 1)[1].strip()
        if line.lower().startswith("explanation:"):
            explanation = line.split(":", 1)[1].strip()

    return {
        "reply": ai_reply,     # FULL chatbot reply
        "status": status,      # None if still clarifying
        "explanation": explanation,
        "session_id": session_id
    }

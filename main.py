# main.py
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from deep_translator import GoogleTranslator

app = FastAPI()

# ---------------- Middleware ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # replace with frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- Translation ----------------
class TextItem(BaseModel):
    text: str
    target_lang: str = "mr"  # default target language is Marathi

@app.post("/translate")
async def translate_text(item: TextItem, request: Request):
    client_ip = request.client.host
    try:
        translated = GoogleTranslator(source="en", target=item.target_lang).translate(item.text)
    except Exception as e:
        return {"error": str(e)}

    return {
        "original_text": item.text,
        "translated_text": translated,
        "target_lang": item.target_lang,
        "ip": client_ip
    }

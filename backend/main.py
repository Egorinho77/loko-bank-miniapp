
from pathlib import Path
from backend.parsers.loko_parser import sync_products
import asyncio
import logging
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx

ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")

from backend.database import (
    init_db,
    save_chat_message,
    get_chat_history,
    get_offices
)

from backend.schemas import ChatRequest, ChatResponse
from backend.services.ai_service import generate_answer


app = FastAPI(
    title="Loko-Bank API",
    description="Backend Telegram Mini App Локо-Банка",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.on_event("startup")
async def startup():
    init_db()

    # Загружаем свежие данные с сайта банка
    result = await sync_products()

    logging.info(
        "Синхронизация продуктов: %s",
        result,
    )

    # Запускаем периодическое обновление каждые 6 часов
    asyncio.create_task(periodic_product_sync())


async def periodic_product_sync():
    while True:
        await asyncio.sleep(6 * 60 * 60)

        try:
            await sync_products()
        except Exception:
            logging.exception(
                "Ошибка периодического обновления продуктов"
            )


@app.get("/")
def root():
    return {
        "message": "Loko-Bank API работает"
    }


@app.get("/api/health")
def health():
    try:
        from backend.database import get_connection

        with get_connection() as connection:
            connection.execute("SELECT 1")

        return {
            "status": "ok",
            "database": "connected"
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Ошибка подключения к базе данных"
        )
@app.get("/api/offices")
def offices(search: str = ""):
    try:
        return get_offices(
            office_type="office",
            search=search
        )
    except Exception:
        logging.exception("Ошибка получения отделений")
        raise HTTPException(
            status_code=500,
            detail="Не удалось получить список отделений"
        )


@app.get("/api/atms")
def atms(search: str = ""):
    try:
        return get_offices(
            office_type="atm",
            search=search
        )
    except Exception:
        logging.exception("Ошибка получения банкоматов")
        raise HTTPException(
            status_code=500,
            detail="Не удалось получить список банкоматов"
        )

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    conversation_id = request.conversation_id
    message = request.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="Сообщение не может быть пустым"
        )

    save_chat_message(
        conversation_id,
        "user",
        message
    )

    history = get_chat_history(conversation_id)

    try:
        answer = await generate_answer(history)

    except httpx.ConnectError:
        raise HTTPException(
            status_code=503,
            detail="Не удалось подключиться к Ollama. Проверьте, запущен ли Ollama."
        )

    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="Модель слишком долго отвечает."
        )

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=502,
            detail=f"Ошибка Ollama: {error.response.text[:500]}"
        )

    except (KeyError, ValueError):
        raise HTTPException(
            status_code=502,
            detail="Ollama вернула некорректный ответ."
        )

    save_chat_message(
        conversation_id,
        "assistant",
        answer
    )

    return ChatResponse(
        conversation_id=conversation_id,
        answer=answer
    )

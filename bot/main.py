
import asyncio
import logging
import os

from aiogram import Bot, Dispatcher
from aiogram.filters import CommandStart
from aiogram.types import (
    Message,
    ReplyKeyboardMarkup,
    KeyboardButton,
    WebAppInfo,
)

from dotenv import load_dotenv

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load_dotenv(os.path.join(ROOT_DIR, ".env"))

BOT_TOKEN = os.getenv("BOT_TOKEN")
WEBAPP_URL = os.getenv("WEBAPP_URL")

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()


@dp.message(CommandStart())
async def start_handler(message: Message):
    keyboard = ReplyKeyboardMarkup(
        keyboard=[
            [
                KeyboardButton(
                    text="Открыть Локо-Банк",
                    web_app=WebAppInfo(url=WEBAPP_URL),
                )
            ]
        ],
        resize_keyboard=True,
    )

    await message.answer(
        "Здравствуйте! Добро пожаловать в Локо-Банк.\n\n"
        "Здесь вы можете ознакомиться с банковскими продуктами "
        "и воспользоваться ИИ-консультантом.",
        reply_markup=keyboard,
    )


async def main():
    if not BOT_TOKEN:
        raise ValueError("Не указан BOT_TOKEN в файле .env")

    if not WEBAPP_URL:
        raise ValueError("Не указан WEBAPP_URL в файле .env")

    logging.basicConfig(level=logging.INFO)
    bot_info = await bot.get_me()
    print(f"Бот успешно подключен: @{bot_info.username}")


    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())

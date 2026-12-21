
import asyncio
import logging
import re

import httpx
from bs4 import BeautifulSoup

from backend.database import save_faq_document

logger = logging.getLogger(__name__)

BASE_URL = "https://www.lockobank.ru"

FAQ_PAGES = [
    {
        "title": "Вопросы и ответы о вкладах",
        "url": f"{BASE_URL}/personal/vklady-i-scheta/",
    },
    {
        "title": "Вопросы и ответы о кредитах",
        "url": f"{BASE_URL}/personal/kredit/",
    },
    {
        "title": "Вопросы и ответы о картах",
        "url": f"{BASE_URL}/personal/karty/debetovye/",
    },
]


def extract_text(html: str) -> str:
    soup = BeautifulSoup(html, "html.parser")

    for element in soup([
        "script",
        "style",
        "noscript",
        "svg",
        "iframe",
    ]):
        element.decompose()

    text = soup.get_text(separator="\n")

    lines = [
        re.sub(r"\s+", " ", line).strip()
        for line in text.splitlines()
    ]

    lines = [
        line for line in lines
        if len(line) > 30
    ]

    return "\n".join(dict.fromkeys(lines))


def split_into_chunks(text: str, chunk_size: int = 1000):
    """
    Разбивает текст на фрагменты примерно по 1000 символов.
    """

    paragraphs = text.splitlines()
    chunks = []
    current_chunk = ""

    for paragraph in paragraphs:
        if len(current_chunk) + len(paragraph) > chunk_size:
            if current_chunk:
                chunks.append(current_chunk.strip())

            current_chunk = paragraph
        else:
            current_chunk += "\n" + paragraph

    if current_chunk.strip():
        chunks.append(current_chunk.strip())

    return chunks


async def fetch_faq_page(
    client: httpx.AsyncClient,
    page: dict,
) -> bool:

    try:
        response = await client.get(page["url"])
        response.raise_for_status()

        text = extract_text(response.text)

        if len(text) < 300:
            logger.warning(
                "Недостаточно текста: %s",
                page["url"],
            )
            return False

        chunks = split_into_chunks(text)

        save_faq_document(
            title=page["title"],
            source_url=page["url"],
            chunks=chunks,
        )

        logger.info(
            "FAQ обновлён: %s, фрагментов: %s",
            page["title"],
            len(chunks),
        )

        return True

    except Exception as error:
        logger.error(
            "Ошибка загрузки FAQ %s: %s",
            page["url"],
            error,
        )

        return False


async def sync_faq() -> dict:
    success = 0
    failed = 0

    headers = {
        "User-Agent": (
            "Mozilla/5.0 "
            "(Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 "
            "(KHTML, like Gecko) "
            "Chrome/120.0 Safari/537.36"
        )
    }

    async with httpx.AsyncClient(
        headers=headers,
        timeout=30.0,
        follow_redirects=True,
        verify=False,
    ) as client:

        for page in FAQ_PAGES:
            result = await fetch_faq_page(client, page)

            if result:
                success += 1
            else:
                failed += 1

            await asyncio.sleep(1)

    return {
        "success": success,
        "failed": failed,
        "total": len(FAQ_PAGES),
    }


import asyncio
import logging
import re

import httpx
from bs4 import BeautifulSoup

from backend.database import save_or_update_product

logger = logging.getLogger(__name__)

BASE_URL = "https://www.lockobank.ru"

PRODUCT_PAGES = [
    {
        "name": "Вклады и накопительные счета",
        "category": "savings",
        "url": f"{BASE_URL}/personal/vklady-i-scheta/",
    },
    {
        "name": "Локо-Вклад",
        "category": "savings",
        "url": f"{BASE_URL}/personal/vklady-i-scheta/vklad/loko-vklad/",
    },
    {
        "name": "Вклад Новые деньги",
        "category": "savings",
        "url": f"{BASE_URL}/personal/vklady-i-scheta/vklad/novye-dengi/",
    },
    {
        "name": "Локо-Счёт Плюс",
        "category": "savings",
        "url": f"{BASE_URL}/personal/vklady-i-scheta/nakopitelnyy-schet/",
    },
    {
        "name": "Кредит наличными",
        "category": "credits",
        "url": f"{BASE_URL}/personal/kredit/nalichnymi/",
    },
    {
        "name": "Каталог кредитов",
        "category": "credits",
        "url": f"{BASE_URL}/personal/kredit/",
    },
    {
        "name": "Дебетовые карты",
        "category": "cards",
        "url": f"{BASE_URL}/personal/karty/debetovye/",
    },
    {
        "name": "Карта ЛокоЯрко МИР",
        "category": "cards",
        "url": f"{BASE_URL}/personal/karty/mir/",
    },
    {
        "name": "Карта ЛокоЯрко",
        "category": "cards",
        "url": f"{BASE_URL}/personal/karty/lokoyarko/",
    },
]


def extract_page_text(html: str) -> str:
    soup = BeautifulSoup(html, "html.parser")

    # Убираем технические элементы страницы
    for element in soup([
        "script",
        "style",
        "noscript",
        "svg",
        "iframe",
    ]):
        element.decompose()

    # Получаем текст из оставшейся HTML-разметки
    text = soup.get_text(separator="\n")

    lines = [
        re.sub(r"\s+", " ", line).strip()
        for line in text.splitlines()
    ]

    lines = [
        line for line in lines
        if line and len(line) > 1
    ]

    # Убираем повторяющиеся строки
    unique_lines = list(dict.fromkeys(lines))

    return "\n".join(unique_lines)[:20000]


async def fetch_product(
    client: httpx.AsyncClient,
    product: dict,
) -> bool:

    try:
        response = await client.get(product["url"])
        response.raise_for_status()

        page_text = extract_page_text(response.text)

        if len(page_text) < 300:
            logger.warning(
                "Недостаточно данных на странице: %s",
                product["url"],
            )
            return False

        save_or_update_product(
            name=product["name"],
            category=product["category"],
            description=page_text,
            source_url=product["url"],
        )

        logger.info(
            "Обновлена информация: %s",
            product["name"],
        )

        return True

    except Exception as error:
        logger.error(
            "Не удалось обновить %s: %s",
            product["name"],
            error,
        )

        return False


async def sync_products() -> dict:
    logger.info("Начинаем обновление продуктов Локо-Банка")

    headers = {
        "User-Agent": (
            "Mozilla/5.0 "
            "(Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 "
            "(KHTML, like Gecko) "
            "Chrome/120.0 Safari/537.36"
        )
    }

    success = 0
    failed = 0

    async with httpx.AsyncClient(
        headers=headers,
        timeout=30.0,
        follow_redirects=True,
        verify=False
    ) as client:

        for product in PRODUCT_PAGES:
            result = await fetch_product(client, product)

            if result:
                success += 1
            else:
                failed += 1

            # Не отправляем запросы слишком часто
            await asyncio.sleep(1)

    result = {
        "success": success,
        "failed": failed,
        "total": len(PRODUCT_PAGES),
    }

    logger.info(
        "Обновление завершено: %s",
        result,
    )

    return result


import sqlite3
from pathlib import Path

from backend.models import ChatMessage

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
DB_PATH = DATA_DIR / "loko_bank.db"


def get_connection():
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")

    return connection


def init_db():
    with get_connection() as connection:
        connection.executescript("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                telegram_id TEXT UNIQUE,
                username TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                description TEXT,
                source_url TEXT
            );

            CREATE TABLE IF NOT EXISTS currency_rates (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                currency TEXT NOT NULL,
                rate REAL NOT NULL,
                date DATE NOT NULL
            );

            CREATE TABLE IF NOT EXISTS offices (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                city TEXT NOT NULL,
                address TEXT NOT NULL,
                phone TEXT,
                working_hours TEXT,
                source_url TEXT,
                type TEXT NOT NULL DEFAULT 'office'
            );

            CREATE TABLE IF NOT EXISTS faq_documents (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                source_url TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS faq_chunks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                document_id INTEGER,
                content TEXT NOT NULL,
                embedding TEXT,
                FOREIGN KEY(document_id) REFERENCES faq_documents(id)
            );

            CREATE TABLE IF NOT EXISTS chat_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                conversation_id TEXT NOT NULL,
                role TEXT NOT NULL,
                content TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE INDEX IF NOT EXISTS idx_chat_conversation
            ON chat_history(conversation_id, id);
        """)        
        columns = connection.execute(
            "PRAGMA table_info(offices)"
        ).fetchall()

        column_names = [column["name"] for column in columns]

        if "type" not in column_names:
            connection.execute(
                """
                ALTER TABLE offices
                ADD COLUMN type TEXT NOT NULL DEFAULT 'office'
                """
            )
        


def save_chat_message(conversation_id: str, role: str, content: str):
    with get_connection() as connection:
        connection.execute(
            """
            INSERT INTO chat_history (conversation_id, role, content)
            VALUES (?, ?, ?)
            """,
            (conversation_id, role, content)
        )


def get_chat_history(conversation_id: str, limit: int = 20):
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT role, content
            FROM chat_history
            WHERE conversation_id = ?
            ORDER BY id DESC
            LIMIT ?
            """,
            (conversation_id, limit)
        ).fetchall()

    rows.reverse()

    return [
        ChatMessage(role=row["role"], content=row["content"])
        for row in rows
    ]

def save_or_update_product(
    name: str,
    category: str,
    description: str,
    source_url: str,
):
    with get_connection() as connection:

        existing = connection.execute(
            """
            SELECT id FROM products
            WHERE source_url = ?
            """,
            (source_url,),
        ).fetchone()

        if existing:
            connection.execute(
                """
                UPDATE products
                SET name = ?,
                    category = ?,
                    description = ?
                WHERE source_url = ?
                """,
                (
                    name,
                    category,
                    description,
                    source_url,
                ),
            )
        else:
            connection.execute(
                """
                INSERT INTO products (
                    name,
                    category,
                    description,
                    source_url
                )
                VALUES (?, ?, ?, ?)
                """,
                (
                    name,
                    category,
                    description,
                    source_url,
                ),
            )
import re


def get_relevant_products(query: str, limit: int = 5):
    """
    Ищет банковские продукты в SQLite по словам из запроса.
    Возвращает список словарей с найденными продуктами.
    """

    import re

    if not query or not query.strip():
        return []

    # Разбиваем запрос на отдельные слова
    words = re.findall(r"[а-яёa-z0-9]+", query.lower())
    words = [word for word in words if len(word) >= 3]

    if not words:
        return []

    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT id, name, category, description, source_url
            FROM products
            """
        ).fetchall()

    results = []

    for row in rows:
        name = (row["name"] or "").lower()
        category = (row["category"] or "").lower()
        description = (row["description"] or "").lower()

        searchable_text = f"{name} {category} {description}"

        score = 0

        for word in words:
            if word in name:
                score += 4
            elif word in category:
                score += 3
            elif word in description:
                score += 1

        if score > 0:
            results.append({
                "id": row["id"],
                "name": row["name"],
                "category": row["category"],
                "description": row["description"] or "",
                "source_url": row["source_url"] or "",
                "score": score
            })

    results.sort(
        key=lambda item: item["score"],
        reverse=True
    )

    return results[:limit]

def save_faq_document(
    title: str,
    source_url: str,
    chunks: list[str],
):
    """
    Сохраняет документ FAQ и его текстовые фрагменты.
    При повторном обновлении заменяет старые фрагменты.
    """

    with get_connection() as connection:
        existing = connection.execute(
            """
            SELECT id FROM faq_documents
            WHERE source_url = ?
            """,
            (source_url,),
        ).fetchone()

        if existing:
            document_id = existing["id"]

            connection.execute(
                """
                UPDATE faq_documents
                SET title = ?
                WHERE id = ?
                """,
                (title, document_id),
            )

            connection.execute(
                """
                DELETE FROM faq_chunks
                WHERE document_id = ?
                """,
                (document_id,),
            )
        else:
            cursor = connection.execute(
                """
                INSERT INTO faq_documents (title, source_url)
                VALUES (?, ?)
                """,
                (title, source_url),
            )

            document_id = cursor.lastrowid

        for chunk in chunks:
            if chunk and chunk.strip():
                connection.execute(
                    """
                    INSERT INTO faq_chunks (document_id, content)
                    VALUES (?, ?)
                    """,
                    (document_id, chunk.strip()),
                )

    return document_id


def get_relevant_faq_chunks(query: str, limit: int = 5):
    """
    Ищет подходящие фрагменты FAQ по словам запроса.
    """

    if not query or not query.strip():
        return []

    words = re.findall(r"[а-яёa-z0-9]+", query.lower())
    words = [word for word in words if len(word) >= 3]

    if not words:
        return []

    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT
                faq_chunks.id,
                faq_chunks.content,
                faq_documents.title,
                faq_documents.source_url
            FROM faq_chunks
            LEFT JOIN faq_documents
                ON faq_chunks.document_id = faq_documents.id
            """
        ).fetchall()

    results = []

    for row in rows:
        content = (row["content"] or "").lower()
        title = (row["title"] or "").lower()

        score = sum(
            2 if word in title else 1
            for word in words
            if word in content or word in title
        )

        if score > 0:
            results.append({
                "id": row["id"],
                "title": row["title"],
                "content": row["content"],
                "source_url": row["source_url"],
                "score": score,
            })

    results.sort(
        key=lambda item: item["score"],
        reverse=True,
    )

    return results[:limit]
def save_or_update_office(
    name: str,
    city: str,
    address: str,
    phone: str = "",
    working_hours: str = "",
    source_url: str = "",
    office_type: str = "office",
):
    """
    Сохраняет или обновляет отделение/банкомат.
    """

    with get_connection() as connection:
        existing = connection.execute(
            """
            SELECT id FROM offices
            WHERE address = ? AND type = ?
            """,
            (address, office_type),
        ).fetchone()

        if existing:
            connection.execute(
                """
                UPDATE offices
                SET name = ?,
                    city = ?,
                    phone = ?,
                    working_hours = ?,
                    source_url = ?
                WHERE id = ?
                """,
                (
                    name,
                    city,
                    phone,
                    working_hours,
                    source_url,
                    existing["id"],
                ),
            )
        else:
            connection.execute(
                """
                INSERT INTO offices (
                    name,
                    city,
                    address,
                    phone,
                    working_hours,
                    source_url,
                    type
                )
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    name,
                    city,
                    address,
                    phone,
                    working_hours,
                    source_url,
                    office_type,
                ),
            )


def get_offices(office_type: str = "office", search: str = ""):
    """
    Возвращает отделения или банкоматы.
    Поддерживает поиск по городу и адресу.
    """

    if office_type not in ("office", "atm"):
        raise ValueError("Некорректный тип объекта")

    with get_connection() as connection:
        if search.strip():
            search_pattern = f"%{search.strip()}%"

            rows = connection.execute(
                """
                SELECT *
                FROM offices
                WHERE type = ?
                  AND (
                    city LIKE ?
                    OR address LIKE ?
                    OR name LIKE ?
                  )
                ORDER BY city, address
                """,
                (
                    office_type,
                    search_pattern,
                    search_pattern,
                    search_pattern,
                ),
            ).fetchall()
        else:
            rows = connection.execute(
                """
                SELECT *
                FROM offices
                WHERE type = ?
                ORDER BY city, address
                """,
                (office_type,),
            ).fetchall()

    return [dict(row) for row in rows]
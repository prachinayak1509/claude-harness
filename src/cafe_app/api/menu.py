import logging

from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from cafe_app.api._common import api_error, ok
from cafe_app.db.models import Category as CategoryRow
from cafe_app.db.session import get_session
from cafe_app.domain.menu import Category, MenuItem

router = APIRouter(prefix="/api", tags=["menu"])
logger = logging.getLogger("cafe_app")


@router.get("/menu")
def get_menu(session: Session = Depends(get_session)) -> dict:
    try:
        stmt = (
            select(CategoryRow)
            .options(selectinload(CategoryRow.items))
            .order_by(CategoryRow.display_order, CategoryRow.id)
        )
        rows = session.execute(stmt).scalars().all()
    except Exception:
        logger.exception("menu.query_failed")
        raise api_error("MENU_UNAVAILABLE", "Could not load the menu right now.", 500)

    categories: list[Category] = []
    for row in rows:
        available_items = sorted(
            (item for item in row.items if item.is_available),
            key=lambda i: (i.display_order, i.id),
        )
        categories.append(
            Category(
                id=row.id,
                name=row.name,
                items=[
                    MenuItem(
                        id=item.id,
                        name=item.name,
                        description=item.description,
                        price=item.price_cents / 100,
                        image_url=item.image_url,
                        is_available=item.is_available,
                    )
                    for item in available_items
                ],
            )
        )

    return ok({"categories": [c.model_dump() for c in categories]})

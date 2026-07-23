from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from cafe_app.db.models import Base, Category, MenuItem


def test_category_and_menu_item_roundtrip(tmp_path) -> None:
    engine = create_engine(f"sqlite:///{tmp_path}/test.db")
    Base.metadata.create_all(engine)
    with Session(engine) as session:
        category = Category(name="Coffee", display_order=0)
        session.add(category)
        session.flush()
        item = MenuItem(
            category_id=category.id,
            name="Latte",
            description="Nice",
            price_cents=400,
            image_url="http://example.test/a.png",
            is_available=True,
            display_order=0,
        )
        session.add(item)
        session.commit()

        fetched = session.get(MenuItem, item.id)
        assert fetched is not None
        assert fetched.category.name == "Coffee"
        assert fetched.price_cents == 400

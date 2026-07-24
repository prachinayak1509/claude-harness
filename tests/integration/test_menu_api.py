import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from cafe_app.db.models import Base, Category, MenuItem
from cafe_app.db import session as session_module


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("CAFE_DATABASE_URL", f"sqlite:///{tmp_path}/test.db")

    engine = create_engine(
        f"sqlite:///{tmp_path}/test.db", connect_args={"check_same_thread": False}
    )
    Base.metadata.create_all(engine)
    factory = sessionmaker(bind=engine, autoflush=False, autocommit=False)
    monkeypatch.setattr(session_module, "_engine", engine)
    monkeypatch.setattr(session_module, "_SessionLocal", factory)

    from cafe_app.api import create_app

    app = create_app()
    with TestClient(app) as test_client:
        yield test_client
    engine.dispose()


def test_menu_empty_state_returns_empty_categories(client) -> None:
    resp = client.get("/api/menu")
    assert resp.status_code == 200
    body = resp.json()
    assert body["error"] is None
    assert body["data"]["categories"] == []


def test_menu_happy_path_returns_categorized_items_ordered(client, tmp_path) -> None:
    engine = session_module._engine
    factory = session_module._SessionLocal
    with factory() as db:
        coffee = Category(name="Coffee", display_order=0)
        lunch = Category(name="Lunch", display_order=1)
        db.add_all([coffee, lunch])
        db.flush()
        db.add_all(
            [
                MenuItem(
                    category_id=coffee.id,
                    name="Cappuccino",
                    description="Foamy",
                    price_cents=450,
                    image_url="https://example.test/cap.png",
                    is_available=True,
                    display_order=1,
                ),
                MenuItem(
                    category_id=coffee.id,
                    name="Espresso",
                    description="Short and strong",
                    price_cents=300,
                    image_url=None,
                    is_available=True,
                    display_order=0,
                ),
                MenuItem(
                    category_id=lunch.id,
                    name="Hidden Soup",
                    description="Should not appear",
                    price_cents=800,
                    image_url=None,
                    is_available=False,
                    display_order=0,
                ),
            ]
        )
        db.commit()

    resp = client.get("/api/menu")
    assert resp.status_code == 200
    body = resp.json()["data"]
    assert [c["name"] for c in body["categories"]] == ["Coffee", "Lunch"]

    coffee_items = body["categories"][0]["items"]
    assert [i["name"] for i in coffee_items] == ["Espresso", "Cappuccino"]
    assert coffee_items[1]["price"] == 4.5
    assert coffee_items[1]["image_url"] == "https://example.test/cap.png"

    lunch_items = body["categories"][1]["items"]
    assert lunch_items == []


def test_menu_item_with_missing_image_url_is_null_not_broken(client) -> None:
    factory = session_module._SessionLocal
    with factory() as db:
        cat = Category(name="Bakery", display_order=0)
        db.add(cat)
        db.flush()
        db.add(
            MenuItem(
                category_id=cat.id,
                name="Bagel",
                description=None,
                price_cents=250,
                image_url=None,
                is_available=True,
                display_order=0,
            )
        )
        db.commit()

    resp = client.get("/api/menu")
    item = resp.json()["data"]["categories"][0]["items"][0]
    assert item["image_url"] is None
    assert item["description"] is None


def test_cafe_info_returns_expected_shape(client) -> None:
    resp = client.get("/api/cafe-info")
    assert resp.status_code == 200
    body = resp.json()["data"]
    assert body["name"]
    assert body["address"]
    assert isinstance(body["hours"], list) and len(body["hours"]) > 0
    assert "@" in body["email"]
    assert "instagram" in body["socials"]

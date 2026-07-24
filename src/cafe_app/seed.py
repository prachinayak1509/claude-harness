"""Seed placeholder demo cafe data. Run with: uv run python -m cafe_app.seed"""

from cafe_app.db.models import Category, MenuItem
from cafe_app.db.session import create_db_session, init_db

_CATEGORIES: list[tuple[str, list[tuple[str, str, int, str]]]] = [
    (
        "Coffee",
        [
            (
                "Cappuccino",
                "Double espresso, steamed milk, deep foam.",
                450,
                "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600",
            ),
            (
                "Caffe Latte",
                "Smooth espresso with silky steamed milk.",
                425,
                "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600",
            ),
            (
                "Pour Over",
                "Slow-brewed single origin, bright and clean.",
                475,
                "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
            ),
            (
                "Iced Cold Brew",
                "Steeped 18 hours, served over ice.",
                475,
                "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600",
            ),
        ],
    ),
    (
        "Pastries",
        [
            (
                "Butter Croissant",
                "Flaky, laminated, baked fresh every morning.",
                375,
                "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600",
            ),
            (
                "Almond Danish",
                "Sweet pastry filled with almond cream.",
                425,
                "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600",
            ),
            (
                "Blueberry Muffin",
                "Loaded with wild blueberries, crumb topping.",
                350,
                "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600",
            ),
        ],
    ),
    (
        "Breakfast",
        [
            (
                "Avocado Toast",
                "Sourdough, smashed avocado, chili flake, lime.",
                925,
                "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600",
            ),
            (
                "Two-Egg Breakfast",
                "Eggs any style, home fries, toast.",
                1050,
                "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
            ),
            (
                "Granola Bowl",
                "House granola, yogurt, seasonal fruit, honey.",
                825,
                "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600",
            ),
        ],
    ),
    (
        "Lunch",
        [
            (
                "Turkey & Swiss Sandwich",
                "Roast turkey, swiss, greens, herb aioli on ciabatta.",
                1150,
                "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600",
            ),
            (
                "Caprese Panini",
                "Fresh mozzarella, tomato, basil, balsamic glaze.",
                1075,
                "https://images.unsplash.com/photo-1524438418049-ab2acb7aa72e?w=600",
            ),
            (
                "Seasonal Soup & Salad",
                "Chef's daily soup with a side house salad.",
                950,
                "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600",
            ),
        ],
    ),
]


def seed() -> None:
    init_db()
    with create_db_session() as session:
        if session.query(Category).count() > 0:
            print("Seed skipped: categories already exist.")
            return

        for order, (category_name, items) in enumerate(_CATEGORIES):
            category = Category(name=category_name, display_order=order)
            session.add(category)
            session.flush()
            for item_order, (name, description, price_cents, image_url) in enumerate(items):
                session.add(
                    MenuItem(
                        category_id=category.id,
                        name=name,
                        description=description,
                        price_cents=price_cents,
                        image_url=image_url,
                        is_available=True,
                        display_order=item_order,
                    )
                )
        print(f"Seeded {len(_CATEGORIES)} categories.")


if __name__ == "__main__":
    seed()

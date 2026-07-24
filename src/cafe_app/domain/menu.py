from pydantic import BaseModel


class MenuItem(BaseModel):
    id: int
    name: str
    description: str | None = None
    price: float
    image_url: str | None = None
    is_available: bool = True


class Category(BaseModel):
    id: int
    name: str
    items: list[MenuItem] = []


class HoursEntry(BaseModel):
    day: str
    open: str
    close: str


class CafeInfo(BaseModel):
    name: str
    tagline: str
    about: str
    address: str
    hours: list[HoursEntry]
    phone: str
    email: str
    socials: dict[str, str]

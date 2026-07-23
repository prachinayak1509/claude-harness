from fastapi import APIRouter

from cafe_app.api._common import ok
from cafe_app.domain.menu import CafeInfo, HoursEntry

router = APIRouter(prefix="/api", tags=["cafe-info"])

_CAFE_INFO = CafeInfo(
    name="The Corner Cup",
    tagline="Your neighborhood cafe, since day one.",
    about=(
        "The Corner Cup started as a single espresso machine and a shared love of "
        "slow mornings. Today we roast small batches, bake daily, and keep the "
        "lights warm for anyone who needs a good seat and a better cup of coffee. "
        "This is a demo cafe - every name, photo, and story here is a placeholder."
    ),
    address="123 Placeholder St, Sample City, ST 00000",
    hours=[
        HoursEntry(day="Mon-Fri", open="07:00", close="18:00"),
        HoursEntry(day="Sat-Sun", open="08:00", close="16:00"),
    ],
    phone="(555) 010-0100",
    email="hello@example-cafe.test",
    socials={
        "instagram": "https://instagram.com/example",
        "facebook": "https://facebook.com/example",
    },
)


@router.get("/cafe-info")
def get_cafe_info() -> dict:
    return ok(_CAFE_INFO.model_dump())

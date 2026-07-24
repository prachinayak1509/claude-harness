"""Entry point: `uv run python -m src` boots the FastAPI app on port 8001."""
import os

import uvicorn


def main() -> None:
    port = int(os.environ.get("PORT", "8001"))
    uvicorn.run("cafe_app.api:app", host="0.0.0.0", port=port, reload=False)


if __name__ == "__main__":
    main()

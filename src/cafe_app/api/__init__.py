from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from starlette.types import Scope

from cafe_app.observability.logging import configure_logging, log_requests

_FRONTEND_DIST = Path(__file__).resolve().parents[3] / "frontend" / "dist"


class SPAStaticFiles(StaticFiles):
    """Serves the Vite build; falls back to index.html for client-side routes."""

    async def get_response(self, path: str, scope: Scope):
        try:
            return await super().get_response(path, scope)
        except Exception as exc:
            status = getattr(exc, "status_code", None)
            if status == 404 and not path.startswith("assets/"):
                return await super().get_response("index.html", scope)
            raise


@asynccontextmanager
async def _lifespan(app: FastAPI):
    from cafe_app.config.settings import get_settings
    from cafe_app.db.session import init_db

    configure_logging(get_settings().log_level)
    init_db()
    yield


def create_app() -> FastAPI:
    app = FastAPI(title="Cafe App", version="0.1.0", lifespan=_lifespan)
    app.middleware("http")(log_requests)

    @app.exception_handler(HTTPException)
    async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
        detail = exc.detail
        if isinstance(detail, dict) and "code" in detail and "message" in detail:
            error = detail
        else:
            error = {"code": "ERROR", "message": str(detail)}
        return JSONResponse(status_code=exc.status_code, content={"data": None, "error": error})

    from cafe_app.api import cafe_info, menu

    app.include_router(menu.router)
    app.include_router(cafe_info.router)

    if _FRONTEND_DIST.exists():
        app.mount(
            "/app",
            SPAStaticFiles(directory=str(_FRONTEND_DIST), html=True),
            name="frontend",
        )

        @app.get("/")
        async def _root_redirect() -> FileResponse:
            return FileResponse(str(_FRONTEND_DIST / "index.html"))

    return app


app = create_app()

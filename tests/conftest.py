import pytest


@pytest.fixture(autouse=True)
def _reset_settings_singleton():
    import cafe_app.config.settings as m

    m._settings = None
    yield
    m._settings = None


@pytest.fixture(autouse=True)
def _reset_db_singletons():
    import cafe_app.db.session as s

    s._engine = None
    s._SessionLocal = None
    yield
    s._engine = None
    s._SessionLocal = None

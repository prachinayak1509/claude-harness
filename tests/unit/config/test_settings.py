def test_settings_defaults(monkeypatch, tmp_path) -> None:
    monkeypatch.delenv("CAFE_DATABASE_URL", raising=False)
    from cafe_app.config.settings import get_settings

    settings = get_settings()
    assert settings.database_url.startswith("sqlite")
    assert settings.log_level == "INFO"


def test_settings_env_override(monkeypatch) -> None:
    monkeypatch.setenv("CAFE_DATABASE_URL", "sqlite:///./override.db")
    from cafe_app.config.settings import get_settings

    assert get_settings().database_url == "sqlite:///./override.db"

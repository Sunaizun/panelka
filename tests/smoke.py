"""Browser smoke test. Needs: pip install playwright && playwright install chromium"""
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = (Path(__file__).parent.parent / "index.html").resolve().as_uri() + "#"
ROUTES = ["home", "catalog", "collections", "c-rainy", "library", "t-landlord", "r-umbrella-1", "r-landlord-2"]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in (1280, 390):
        page = browser.new_page(viewport={"width": width, "height": 800}, locale="en-US")
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        for route in ROUTES:
            page.goto(URL + route)
            page.reload()
            page.wait_for_timeout(200)
            assert page.evaluate("document.documentElement.scrollWidth") <= width, f"{route} is too wide"
        page.goto(URL + "home")
        page.fill("#hs", "horror")
        assert "Ninth Bell" in page.inner_text("#sug")
        page.goto(URL + "r-landlord-1")
        page.click("#nx")
        page.wait_for_timeout(700)
        page.click("#bk")
        page.goto(URL + "library")
        assert "Bookmarks" in page.inner_text("#v-library")
        page.goto(URL + "home")
        page.select_option("#lang", "ru")
        for route in ROUTES:
            page.goto(URL + route)
            page.reload()
            page.wait_for_timeout(200)
            assert page.evaluate("document.documentElement.scrollWidth") <= width, f"{route} is too wide in Russian"
        page.goto(URL + "catalog")
        page.fill("#hs", "ужасы")
        assert page.inner_text("#count").startswith("1 тайтл")
        assert not errors, errors
    browser.close()
print("Smoke test passed")

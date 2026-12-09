"""Tests that every poster style is wired up: a label in the style list, a renderer, and a button on the site."""

import re
from pathlib import Path

ROOT = Path(__file__).parent.parent
POSTERS = (ROOT / "wayfarer" / "ui" / "posters.js").read_text(encoding="utf-8")


def style_keys():
    line = re.search(r"const POSTER_STYLES = \[(.*)\];", POSTERS)
    assert line, "posters.js has no POSTER_STYLES list"
    return re.findall(r'\["(\w+)", "[^"]+"\]', line.group(1))


def test_every_style_has_a_renderer():
    renderers = re.search(r"const POSTER_RENDERERS = \{(.*)\};", POSTERS)
    assert renderers, "posters.js has no POSTER_RENDERERS map"
    keys = re.findall(r"(\w+): poster\w+", renderers.group(1))
    assert sorted(keys) == sorted(style_keys())


def test_default_style_is_in_the_list():
    default = re.search(r'const DEFAULT_POSTER = "(\w+)";', POSTERS).group(1)
    assert default in style_keys()


def test_site_offers_every_style():
    site = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    assert re.findall(r'data-style="(\w+)"', site) == style_keys()


def test_site_copy_of_posters_is_current():
    # docs/app/posters.js is written by assets/make_assets.py. Run it after changing the posters.
    assert (ROOT / "docs" / "app" / "posters.js").read_text(encoding="utf-8") == POSTERS

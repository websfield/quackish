# -*- coding: utf-8 -*-
"""Where Buck's files live, and the few ways they are read and written.

Everything is plain JSON or JSON Lines in the `buck/` folder, so a person, Codex and Claude can all
read the same state without a database. `BUCK_HOME` points the tools at another copy (the tests use
it).
"""
import json
import os
from datetime import datetime, timezone
from pathlib import Path


def home() -> Path:
    return Path(os.environ.get("BUCK_HOME") or Path(__file__).resolve().parent.parent)


def repo() -> Path:
    """The repository root, which the links in the guide and the knowledge base are relative to."""
    return Path(os.environ.get("BUCK_REPO") or home().parent)


def now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def read_json(name: str):
    return json.loads((home() / name).read_text(encoding="utf-8"))


def write_json(name: str, data) -> None:
    write_text(name, json.dumps(data, indent=2, ensure_ascii=False) + "\n")


def write_text(name: str, text: str) -> None:
    path = home() / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def read_lines(name: str) -> list:
    """A JSON Lines file as a list; a missing file is an empty one. A broken line names itself."""
    path = home() / name
    if not path.exists():
        return []
    out = []
    # split on the newline only: splitlines() would also break a record at U+2028 and its kin
    for n, line in enumerate(path.read_text(encoding="utf-8").split("\n"), 1):
        if not line.strip():
            continue
        try:
            out.append(json.loads(line))
        except ValueError as e:
            raise ValueError(f"{name} line {n} is not JSON: {e}") from None
    return out


def append_line(name: str, record: dict) -> dict:
    path = home() / name
    with path.open("a", encoding="utf-8", newline="\n") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")
    return record

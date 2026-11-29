#!/usr/bin/env python3
"""Reuse the guarded manual delivery transaction for the narrowly scoped hotfix."""
import importlib.util
from pathlib import Path

file = Path(__file__).with_name("wikimanager_delivery_v2222.py")
spec = importlib.util.spec_from_file_location("hotfix_delivery_base", file)
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)

def renamed(value):
    return value.replace("2.22.2", "2.22.2.1").replace("2_22_2", "2_22_2_1")

base.VERSION = "2.22.2.1"
base.TAG = "2_22_2_1"
base.RELEASE_URL = "https://github.com/danrego/RevisaWiki/releases/tag/v2.22.2.1"
base.MANUAL_FILES = {role: renamed(name) for role, name in base.MANUAL_FILES.items()}
base.SUPPORT_FILES = {role: (renamed(name), pattern) for role, (name, pattern) in base.SUPPORT_FILES.items()}
base.OPTIONAL_INSTALLATION_FILES = {renamed(name) for name in base.OPTIONAL_INSTALLATION_FILES}

if __name__ == "__main__":
    base.main()

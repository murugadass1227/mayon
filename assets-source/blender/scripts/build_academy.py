"""Blender 5.3 orchestrator. Run from repo root after export.mjs --prepare."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from academy_blender_utils import build_character, build_environment, save_shared_libraries


def main():
    save_shared_libraries()
    for actor in ("student", "mentor"):
        build_character(actor)
    for setting in ("home", "chennai", "reception", "classroom", "graduation"):
        build_environment(setting)


if __name__ == "__main__":
    main()

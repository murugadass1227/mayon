"""Re-export optimized GLBs from all Blender source files and invoke Meshopt compression."""
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from academy_blender_utils import REPO_ROOT, build_character, build_environment, save_shared_libraries


def main():
    save_shared_libraries()
    for actor in ("student", "mentor"):
        build_character(actor)
    for setting in ("home", "chennai", "reception", "classroom", "graduation"):
        build_environment(setting)
    if "--compress" in sys.argv:
        subprocess.run(["node", "assets-source/blender/scripts/export.mjs"], cwd=str(REPO_ROOT), check=True)


if __name__ == "__main__":
    main()

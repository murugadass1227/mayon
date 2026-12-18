"""Build and rig the MAP Academy adult Indian female student character."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from academy_blender_utils import build_character


def main():
    build_character("student")


if __name__ == "__main__":
    main()

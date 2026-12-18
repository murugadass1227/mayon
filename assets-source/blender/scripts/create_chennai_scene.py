"""Build Scene 02 (Chennai Street Journey) environment .blend and staging GLB."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from academy_blender_utils import build_environment


def main():
    build_environment("chennai")


if __name__ == "__main__":
    main()

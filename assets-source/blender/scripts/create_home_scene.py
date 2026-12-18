"""Build Scene 01 (Chennai Home Study) environment .blend and staging GLB."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from academy_blender_utils import build_environment


def main():
    build_environment("home")


if __name__ == "__main__":
    main()

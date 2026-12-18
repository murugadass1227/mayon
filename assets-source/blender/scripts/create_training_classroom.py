"""Build Scene 04 (MAP Academy Training Classroom) environment .blend and staging GLB."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from academy_blender_utils import build_environment


def main():
    build_environment("classroom")


if __name__ == "__main__":
    main()

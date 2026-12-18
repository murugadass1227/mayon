"""Generate reusable armature and skeletal animation actions library."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from academy_blender_utils import save_shared_libraries


def main():
    save_shared_libraries()


if __name__ == "__main__":
    main()

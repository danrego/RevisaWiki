"""Check each installable RevisaWiki 2.6 file with MediaWiki pre-save."""

import argparse
from pathlib import Path

from check_v23_release_presave import run


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('runtime', type=Path)
    parser.add_argument('receipt_dir', type=Path)
    args = parser.parse_args()
    run(args.runtime, args.receipt_dir, '2.6')

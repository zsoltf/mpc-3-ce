#!/usr/bin/env python3
"""Exercise the stock-only 3.11 preparation path using real local inputs.

Usage: mpc-311-preparation-test.py OLD_MPC NEW_MPC NEW_IMAGE
OLD_MPC is pristine 3.10.1.12; NEW_MPC/NEW_IMAGE are pristine Gen1 3.11.0.12.
No runtime, root patcher, update-image builder or device is exercised.
"""
import argparse
import hashlib
from pathlib import Path
import subprocess
import sys
import tempfile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('old_mpc', type=Path)
parser.add_argument('mpc', type=Path)
parser.add_argument('image', type=Path)
args = parser.parse_args()
repo = Path(__file__).resolve().parents[1]
patcher = repo / 'firmware/patch-mpc-ce.py'
decoder = repo / 'scripts/image_format.py'
profile = '--mpc-3.11.0.12'


def run(script, *arguments, error=None):
    command = [sys.executable, str(script), *map(str, arguments)]
    result = subprocess.run(command, text=True, capture_output=True)
    print('$', ' '.join(command))
    print(result.stdout + result.stderr, end='')
    assert (result.returncode == 0) == (error is None), result.returncode
    if error:
        assert error in result.stdout + result.stderr


stock = args.mpc.read_bytes()
assert hashlib.sha256(stock).hexdigest() == 'd12a66a2f25c52c423c21eb73b71b6ff0054ea54cf1e24e6be3948f16d7f9864'
with tempfile.TemporaryDirectory(prefix='mpc-311-preparation-') as directory:
    work = Path(directory)
    candidate, root = work / 'ce-MPC', work / 'root.ext'
    run(decoder, args.image, root, profile)
    assert root.stat().st_size == 455141376
    assert hashlib.sha256(root.read_bytes()).hexdigest() == 'cb56bc7b4b7663dcfa94e008e3af35755c26a625ecc441734bb14cc21ac71b85'
    run(patcher, args.mpc, candidate, profile)
    # Literal contract is independent of the candidate patch manifest.
    expected = bytearray(stock)
    assert stock[0x04fc8674:0x04fc8680] == b' Firmware\0\0\0'
    assert stock[0x06f3fcc8:0x06f3fccc] == b'\x02\0\0\0'
    expected[0x04fc8674:0x04fc8680] = b' CE 0.5.0\0\0\0'
    expected[0x06f3fcc8:0x06f3fccc] = bytes(4)
    assert candidate.read_bytes() == expected and len(expected) == 119218644
    assert hashlib.sha256(expected).hexdigest() == '95688b2ac2c9a4a0aaad695eaf6e361bee5df3ef21bf4b3d6a52e53e033e209b'
    run(patcher, args.mpc, args.mpc, profile, error='output must not replace')
    rejected = work / 'rejected'
    run(patcher, args.old_mpc, rejected, profile, error='wrong pristine MPC')
    run(patcher, candidate, rejected, profile, error='wrong pristine MPC')
    for previous in (None, '--mpc-3.10', '--mpc-3.10.1.12'):
        flags = [previous] if previous else []
        run(patcher, args.mpc, rejected, *flags, error='wrong pristine MPC')
    assert not rejected.exists()
    # Refusals also preserve an already existing destination.
    rejected.write_bytes(b'preserve existing output')
    run(patcher, args.old_mpc, rejected, profile, error='wrong pristine MPC')
    run(decoder, args.image, rejected, '--mpc-3.10.1.12', error='wrong 3.10.1.12 stock image')
    run(decoder, args.image, rejected, profile, '--mpc-3.10', error='not allowed with argument')
    assert rejected.read_bytes() == b'preserve existing output'
assert args.mpc.read_bytes() == stock
print('PASS: exact stock decode and two-slot patch; wrong-version, reapply and in-place refusals; existing output and stock preserved')

#!/usr/bin/env python3
"""Exercise exact 3.11 native admission and version refusal with real ELF inputs."""
import argparse
import json
from pathlib import Path
import subprocess
import sys
import tempfile

repo = Path(__file__).resolve().parents[1]
p = argparse.ArgumentParser(description=__doc__)
p.add_argument('stock', type=Path)
p.add_argument('ce', type=Path)
p.add_argument('previous_stock', type=Path)
a = p.parse_args()
observer = repo / 'controllers/program-observer'


def run(*args, accepted=True, env=None):
    import os
    result = subprocess.run([sys.executable, '-B', *map(str, args)],
                            capture_output=True, text=True,
                            env=dict(os.environ, **(env or {})))
    if (result.returncode == 0) != accepted:
        raise AssertionError(result.stdout + result.stderr)
    return result.stdout + result.stderr


with tempfile.TemporaryDirectory(prefix='mpclearn-311-native-') as td:
    output = Path(td)
    log = run(observer/'model-prepare.py', a.ce, output/'pinned.h', '--command-3.11.0.12')
    assert '341 hooks' in log and 'no direct ARM branch' in log
    profile = (output/'model-build-profile.h').read_text()
    assert '#define MODEL_FIRMWARE_311012 1' in profile
    assert '#define MODEL_FIRMWARE_310112' not in profile
    for wrong in (a.stock, a.previous_stock):
        error = run(observer/'model-prepare.py', wrong, output/'refused.h', '--command-3.11.0.12', accepted=False)
        assert 'wrong MPC CE ELF' in error and not (output/'refused.h').exists()
    for mode in ('--command-3.10', '--command-3.10.1.12', '--command'):
        error = run(observer/'model-prepare.py', a.ce, output/'refused.h', mode, accepted=False)
        assert 'wrong MPC CE ELF' in error
    ui = run(observer/'native-preferences-prepare.py', a.ce, a.stock, output/'native.h',
             env={'MPCLEARN_FIRMWARE': '3.11.0.12'})
    assert '225 traced ranges' in ui and '4 hooks' in ui
    run(observer/'native-preferences-join.py', output/'model-build-profile.h', output/'pinned.h', output/'native.h')
    error = run(observer/'native-preferences-prepare.py', a.ce, a.previous_stock, output/'refused.h',
                env={'MPCLEARN_FIRMWARE': '3.11.0.12'}, accepted=False)
    assert 'wrong exact' in error
    # Names describe the positional model ABI, while preparation selects by old
    # address. Check both so a misleading name cannot conceal a shifted site.
    model = json.loads((observer/'model-311012-coordinates.json').read_text())
    for index, name, old in ((23, 'mute_commit', '0xe29938'),
                             (24, 'compact_bool_commit', '0xe4af4c'),
                             (25, 'color_commit', '0xe524b8')):
        assert (model['sites'][index]['name'], model['sites'][index]['old']) == (name, old)
print('PASS exact 3.11 command/UI preparation, shared destructor, positional ABI and stock/wrong-version refusal; native MPC runtime unobserved')

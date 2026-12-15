#!/usr/bin/env python3
"""Read-only paired evidence for two CE data slots in exact stock ARM ELFs."""
import argparse
import hashlib
import json
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('old', type=Path, help='exact stock 3.10.1.12 MPC')
parser.add_argument('new', type=Path, help='exact stock 3.11.0.12 MPC')
args = parser.parse_args()
class Image:
    def __init__(self, path, size, digest):
        self.path = str(path)
        self.raw = path.read_bytes()
        assert len(self.raw) == size
        assert hashlib.sha256(self.raw).hexdigest() == digest
        assert self.raw[:7] == b'\x7fELF\x01\x01\x01'
        assert struct.unpack_from('<HH', self.raw, 16) == (3, 40)
        off = struct.unpack_from('<I', self.raw, 28)[0]
        ent, count = struct.unpack_from('<HH', self.raw, 42)
        self.loads = [struct.unpack_from('<8I', self.raw, off + i * ent)
                      for i in range(count)]
        self.loads = [x for x in self.loads if x[0] == 1]
        off = struct.unpack_from('<I', self.raw, 32)[0]
        ent, count, index = struct.unpack_from('<HHH', self.raw, 46)
        sections = [struct.unpack_from('<10I', self.raw, off + i * ent)
                    for i in range(count)]
        names = sections[index][4]
        self.sections = {}
        for s in sections:
            start = names + s[0]
            self.sections[self.raw[start:self.raw.index(b'\0', start)].decode()] = s
        sym = self.sections['.dynsym']
        names = self.sections['.dynstr'][4]
        symbols = []
        for i in range(0, sym[5], sym[9]):
            start = names + struct.unpack_from('<I', self.raw, sym[4] + i)[0]
            symbols.append(self.raw[start:self.raw.index(b'\0', start)].decode())
        rel, plt = self.sections['.rel.plt'], self.sections['.plt']
        self.plt = {}
        for i in range(0, rel[5], rel[9]):
            _, info = struct.unpack_from('<II', self.raw, rel[4] + i)
            self.plt[plt[3] + 20 + 12 * (i // rel[9])] = symbols[info >> 8]

    def offset(self, va, size=4):
        return next(off + va - start for _, off, start, _, length, _, _, _ in self.loads
                    if start <= va and va + size <= start + length)

    def at(self, va, size):
        off = self.offset(va, size)
        return self.raw[off:off + size]

    def word(self, va):
        return struct.unpack('<I', self.at(va, 4))[0]

    def branch(self, va):
        w = self.word(va)
        assert w >> 24 == 0xeb
        d = w & 0xffffff
        if d & 0x800000:
            d -= 1 << 24
        return va + 8 + d * 4

    def string(self, va):
        off = self.offset(va)
        return self.raw[off:self.raw.index(b'\0', off)]

old = Image(args.old, 117887164,
            '06cf5baa640c4550c2a831ce2828a852247d20a9bb385c55146e5b2baaef086f')
new = Image(args.new, 119218644,
            'd12a66a2f25c52c423c21eb73b71b6ff0054ea54cf1e24e6be3948f16d7f9864')

# The prior independently traced stock owners and consumer observations are
# retained in firmware/mpc-310112-slot-check.py. Both ELFs are checked here.
for e, rtti, vptr, ctor_literal, ctor_add, label, ref1, add1, ref2, add2 in [
    (old, 0x06f2fd4c, 0x06f2fcb4, 0x039b74dc, 0x039b7264,
     0x04f0ef84, 0x039b74fc, 0x039b755c, 0x039b79e4, 0x039b8034),
    (new, 0x07074d24, 0x07074c8c, 0x03a6ee1c, 0x03a6eba4,
     0x04fc8674, 0x03a6ee3c, 0x03a6ee9c, 0x03a6f324, 0x03a6f974),
]:
    assert e.string(e.word(rtti + 4)) == b'N16TouchPreferences7InfoTabE'
    assert e.word(vptr - 8) == 0 and e.word(vptr - 4) == rtti
    assert e.word(ctor_literal) + ctor_add + 8 + 0x68 == vptr
    assert e.word(ctor_add) == 0xe08f3003
    assert e.word(ctor_add + 4) == 0xe2832068
    assert e.word(ctor_add + 8) == 0xe5842000
    assert e.word(ref1) + add1 + 8 == label
    assert e.word(ref2) + add2 + 8 == label
    assert e.word(add1 + 4) == 0xe1c200d0  # first 8 bytes
    assert e.word(add1 + 8) == 0xe5d2e008  # ninth byte
    assert e.word(add2 + 4) == 0xe5d3c008  # allocation branch, ninth byte
    assert e.word(add2 + 8) == 0xe1c320d0  # allocation branch, first 8 bytes
    assert e.at(label, 12) == b' Firmware\0\0\0'
    assert e.raw.count(b' Firmware\0\0\0') == 1
for e, adds in [(old, [0x039b746c, 0x039b753c]),
                (new, [0x03a6edac, 0x03a6ee7c])]:
    for addr in adds:
        assert e.word(addr) == 0xe2889009  # append exactly nine bytes

for e, rtti, vptr, slot, function, literal, add, writer, strptr, base in [
    (old, 0x06e837a4, 0x06e837b8, 9, 0x022ee6e0, 0x022ee7a8,
     0x022ee714, 0x02322c10, 0x04ea21e0, 0x06dfd7e0),
    (new, 0x06fc7b08, 0x06fc7b1c, 9, 0x0236d5a8, 0x0236d670,
     0x0236d5dc, 0x023a2d18, 0x04f5a7c0, 0x06f40cb0),
]:
    assert e.string(e.word(rtti + 4)) == b'4Az01'
    assert e.word(vptr - 8) == 0 and e.word(vptr - 4) == rtti
    assert e.word(vptr + slot * 4) == function
    assert e.word(literal) + add + 8 == base
    assert e.word(add + 4) == 0xe285602c  # r6 = table +44
    assert e.word(add + 0x30) == 0xe285100c  # r1 = table +12
    assert e.word(add + 0x34) == 0xe1a02006  # r2 = table +44
    assert e.branch(add + 0x3c) == writer
    assert e.word(base + 0x14) == strptr
    assert e.string(strptr) == b'ehci_hcd'
    assert e.word(base + 0x18) == 2
    assert [(e.string(e.word(base + off)), e.word(base + off + 4))
            for off in range(12, 44, 8)] == [
                (b'ffb20000', 3), (b'ehci_hcd', 2), (b'ff540000', 2), (b'ff580000', 1)]
    for literal_off, add_off, value in [
        (0x1014, 0x40, b'/proc/irq'),
        (0x101c, 0x80, b'/proc/irq/'),
        (0x1020, 0x84, b'/smp_affinity_list'),
    ]:
        target = e.word(writer + literal_off) + writer + add_off + 8
        assert e.string(target) == value
    assert e.word(writer + 0x31c) == 0xe5988004  # matched row +4 is CPU number
    assert e.word(writer + 0x400) == 0xe1a01008  # integer formatting argument
    assert e.plt[e.branch(writer + 0x404)] == '_ZNSolsEi'
    assert e.plt[e.branch(writer + 0x304)] == 'strstr'

# Compare instruction bodies without masking scalar operands: every change
# must be an explicitly referenced PC literal or a branch displacement. Branch
# opcode/condition/link bits must agree. Paired PLT symbols must agree.
def compare(old_start, new_start, size):
    literals = set()
    for i in range(0, size, 4):
        w = old.word(old_start + i)
        if w & 0x0f7f0000 == 0x051f0000:
            target = old_start + i + 8 + (1 if w & 0x00800000 else -1) * (w & 0xfff)
            if old_start <= target < old_start + size:
                literals.add(target - old_start)
    changed_branches, changed_literals, plt_calls = 0, 0, 0
    for i in range(0, size, 4):
        a, b = old.word(old_start + i), new.word(new_start + i)
        if i in literals:
            changed_literals += a != b
            continue
        if a & 0x0e000000 == 0x0a000000:
            assert a & 0xff000000 == b & 0xff000000
            if a >> 24 == 0xeb:
                x, y = old.branch(old_start + i), new.branch(new_start + i)
                if x in old.plt or y in new.plt:
                    assert old.plt.get(x) == new.plt.get(y)
                    plt_calls += 1
            changed_branches += a != b
        else:
            assert a == b, (hex(old_start+i), hex(new_start+i), hex(a), hex(b))
    return dict(old_start=hex(old_start), new_start=hex(new_start), size=size,
                unchanged_nonliteral_nonbranch_words=True,
                changed_branch_displacements=changed_branches,
                changed_pc_literals=changed_literals, matching_plt_calls=plt_calls)

comparisons = {
    'InfoTab_constructor': compare(0x039b7194, 0x03a6ead4, 0x16f4),
    'Az01_policy': compare(0x022ee6e0, 0x0236d5a8, 0xd0),
    'IRQ_writer': compare(0x02322c10, 0x023a2d18, 0x116c),
}
label_off = new.offset(0x04fc8674, 12)
cpu_off = new.offset(0x06f40cc8, 4)
assert label_off == 0x04fc8674 and cpu_off == 0x06f3fcc8
patched = bytearray(new.raw)
patched[label_off:label_off+12] = b' CE 0.5.0\0\0\0'
patched[cpu_off:cpu_off+4] = bytes(4)
changed = [i for i, (a,b) in enumerate(zip(new.raw, patched)) if a != b]
assert changed == list(range(label_off+1, label_off+9)) + [cpu_off]
spec = json.loads((ROOT / 'firmware/mpc-ce-3.11.0.12.json').read_text())
assert spec['size'] == len(new.raw)
assert spec['input_sha256'] == hashlib.sha256(new.raw).hexdigest()
assert spec['output_sha256'] == hashlib.sha256(patched).hexdigest()
assert [(s['offset'], bytes.fromhex(s['before_hex']), bytes.fromhex(s['after_hex']), s['unique'])
        for s in spec['slots']] == [
            (label_off, b' Firmware\0\0\0', b' CE 0.5.0\0\0\0', True),
            (cpu_off, b'\x02\0\0\0', bytes(4), False)]
print('PASS: exact 3.11.0.12 CE label and IRQ-policy slots, RTTI owners, '
      'nine-byte append, table row and native writer; paired scalar instructions and PLT calls')
print(json.dumps({'comparisons': comparisons,
                  'label_file_offset': hex(label_off),
                  'ehci_cpu_file_offset': hex(cpu_off),
                  'output_sha256': hashlib.sha256(patched).hexdigest()}, indent=2))
print('Native display, effective IRQ affinity and playback remain unobserved.')

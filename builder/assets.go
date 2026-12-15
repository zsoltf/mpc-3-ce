package main

import "embed"

//go:embed resources/311012/ssh/manifest.json resources/311012/ssh/patch.bin resources/311012/no-ssh/manifest.json resources/311012/no-ssh/patch.bin resources/311012/diagnostics/manifest.json resources/311012/diagnostics/patch.bin resources/310112/ssh/manifest.json resources/310112/ssh/patch.bin resources/310112/no-ssh/manifest.json resources/310112/no-ssh/patch.bin resources/310112/diagnostics/manifest.json resources/310112/diagnostics/patch.bin resources/ssh/manifest.json resources/ssh/patch.bin resources/no-ssh/manifest.json resources/no-ssh/patch.bin resources/diagnostics/manifest.json resources/diagnostics/patch.bin resources/310/ssh/manifest.json resources/310/ssh/patch.bin resources/310/no-ssh/manifest.json resources/310/no-ssh/patch.bin resources/310/diagnostics/manifest.json resources/310/diagnostics/patch.bin
var assets embed.FS

package main

import (
	"bytes"
	"crypto/ed25519"
	"crypto/rand"
	"crypto/rsa"
	"encoding/pem"
	"testing"

	"golang.org/x/crypto/ssh"
)

func TestNormalizeOwnerPublicKey(t *testing.T) {
	public, private, err := ed25519.GenerateKey(rand.Reader)
	if err != nil {
		t.Fatal(err)
	}
	sshPublic, err := ssh.NewPublicKey(public)
	if err != nil {
		t.Fatal(err)
	}
	canonical := ssh.MarshalAuthorizedKey(sshPublic)
	withComment := append(append([]byte(nil), bytes.TrimSpace(canonical)...), []byte(" owner@studio\n")...)
	got, err := normalizeOwnerPublicKey(withComment)
	if err != nil {
		t.Fatalf("valid Ed25519 key with comment rejected: %v", err)
	}
	if !bytes.Equal(got, canonical) {
		t.Fatal("public key was not normalized to its canonical comment-free form")
	}

	rsaPrivate, err := rsa.GenerateKey(rand.Reader, 1024)
	if err != nil {
		t.Fatal(err)
	}
	rsaPublic, err := ssh.NewPublicKey(&rsaPrivate.PublicKey)
	if err != nil {
		t.Fatal(err)
	}
	privateBlock, err := ssh.MarshalPrivateKey(private, "must reject")
	if err != nil {
		t.Fatal(err)
	}
	cases := map[string][]byte{
		"empty":           nil,
		"malformed":       []byte("this is not a key\n"),
		"rsa":             ssh.MarshalAuthorizedKey(rsaPublic),
		"private":         pem.EncodeToMemory(privateBlock),
		"multiple":        append(append([]byte(nil), canonical...), canonical...),
		"options":         append([]byte(`from="127.0.0.1" `), canonical...),
		"leading comment": append([]byte("# owner key\n"), canonical...),
	}
	for name, input := range cases {
		t.Run(name, func(t *testing.T) {
			if _, err := normalizeOwnerPublicKey(input); err == nil {
				t.Fatal("invalid owner key accepted")
			}
		})
	}
}

func TestPatchVariantSelection(t *testing.T) {
	previous, previousSize := currentFirmware, rootSize
	t.Cleanup(func() { currentFirmware, rootSize = previous, previousSize })
	for _, profile := range firmwareProfiles {
		t.Run(profile.Name, func(t *testing.T) {
			if err := selectFirmware(profile.ImageSHA256); err != nil {
				t.Fatal(err)
			}
			if !currentFirmware.Diagnostics {
				t.Fatal("supported firmware lost diagnostics")
			}

			disabled, _, placeholder, err := loadPatch(recipeNoSSH)
			if err != nil {
				t.Fatal(err)
			}
			if disabled.SSHEnabled || disabled.KeyOffset != -1 || len(placeholder) != 0 {
				t.Fatal("default patch does not explicitly disable SSH")
			}
			enabled, _, placeholder, err := loadPatch(recipeSSH)
			if err != nil {
				t.Fatal(err)
			}
			if !enabled.SSHEnabled || enabled.KeyOffset < 0 || len(placeholder) != 81 {
				t.Fatal("owner-key patch does not expose its verified 81-byte key slot")
			}
			diagnostics, _, placeholder, err := loadPatch(recipeDiagnostics)
			if err != nil {
				t.Fatal(err)
			}
			if diagnostics.SSHEnabled || diagnostics.KeyOffset != -1 || len(placeholder) != 0 || diagnostics.PatchedSHA256 == disabled.PatchedSHA256 {
				t.Fatal("diagnostic patch is not a distinct no-SSH recipe")
			}
			if _, err := selectRecipe([]byte("key"), true); err == nil {
				t.Fatal("diagnostic recipe accepted an SSH key")
			}
		})
	}
}

// Pin the independent input contract so an accidental profile omission cannot
// shrink the recipe-selection loop and leave the release untested.
func TestMPC311Profile(t *testing.T) {
	previous, previousSize := currentFirmware, rootSize
	t.Cleanup(func() { currentFirmware, rootSize = previous, previousSize })
	if err := selectFirmware("f9297e37fe2e29cf067073cf6ffe360010c96adc889afdbf8896a7132e34e685"); err != nil {
		t.Fatal(err)
	}
	if currentFirmware.Name != "3.11.0.12" || rootSize != 455141376 || currentFirmware.Recipes != "resources/311012/" {
		t.Fatalf("wrong 3.11 profile: %+v", currentFirmware)
	}
	for _, variant := range []recipeKind{recipeNoSSH, recipeSSH, recipeDiagnostics} {
		manifest, _, _, err := loadPatch(variant)
		if err != nil {
			t.Fatal(err)
		}
		if manifest.OriginalSHA256 != "cb56bc7b4b7663dcfa94e008e3af35755c26a625ecc441734bb14cc21ac71b85" {
			t.Fatalf("%s recipe does not target exact stock 3.11 root", variant)
		}
	}
	if err := selectFirmware("unknown"); err == nil {
		t.Fatal("unknown firmware accepted")
	}
}

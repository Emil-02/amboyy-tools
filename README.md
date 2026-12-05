# amboyy-tools

**Check before you ship.** Seven small open-source tools for the boring, dangerous parts of shipping software: leaked secrets, exposed personal data, forgotten `.env` files, open database rules, unhealthy repos, unknown devices on the network, and scam links.

🌐 **[emil-02.github.io/amboyy-tools](https://emil-02.github.io/amboyy-tools/)**

```sh
brew tap emil-02/tap
brew install jaga cekdulu sensor envboy netboy
gh extension install Emil-02/gh-spruce
```

## The tools

| Tool | What it checks | Stack | Install |
|---|---|---|---|
| [jaga](https://github.com/Emil-02/jaga) | Secrets, personal data, and repo health before deploy, in one report | Go · CLI · GitHub Action · MCP | `brew install emil-02/tap/jaga` |
| [leakboy](https://github.com/Emil-02/leakboy) | A deployed app from the outside: open Supabase RLS, Firebase rules, secrets in bundles and source maps, exposed `.env`/`.git` | TypeScript · CLI · GitHub Action · [Web](https://leakboy-web-et8r.vercel.app) | [From source](https://github.com/Emil-02/leakboy#install--use) or `uses: Emil-02/leakboy@v0.1.1` |
| [envboy](https://github.com/Emil-02/envboy) | Every `.env` file across your repos: encrypted backup, restore, leak checks, pre-commit guard | Go · CLI · TUI | `brew install emil-02/tap/envboy` |
| [sensor](https://github.com/Emil-02/sensor) | Indonesian personal data (NIK, KK, NPWP, phone, bank account, KTP photos) in text, logs, and images | Go · CLI · library · [Web](https://emil-02.github.io/sensor/) | `brew install emil-02/tap/sensor` |
| [gh-spruce](https://github.com/Emil-02/gh-spruce) | The health of every repo you own, with fixes as pull requests | Go · gh extension · [Web](https://gh-spruce.vercel.app) | `gh extension install Emil-02/gh-spruce` |
| [netboy](https://github.com/Emil-02/netboy) | Devices, open ports, and risky services on your network | Go · CLI | `brew install emil-02/tap/netboy` |
| [cekdulu](https://github.com/Emil-02/cekdulu) | Links, APKs, phone numbers, and bank accounts for scam signs | Go · CLI · API · bots | `brew install emil-02/tap/cekdulu` |

All Go tools also install with `go install` and ship prebuilt binaries for macOS, Linux, and Windows on their release pages. See the [install table](https://emil-02.github.io/amboyy-tools/#install).

## When to reach for which

1. **While you code:** `envboy` keeps `.env` files safe, `sensor` masks personal data in logs and exports.
2. **Before you push or deploy:** `jaga`.
3. **After you deploy:** `leakboy`.
4. **Across your GitHub profile:** `gh-spruce`.
5. **On your network:** `netboy`.
6. **Before you trust a link or a number:** `cekdulu`.

## Bahasa Indonesia

`amboyy-tools` adalah kumpulan tujuh tool open source yang saya rawat untuk memeriksa kode, aplikasi, dan jaringan sebelum dirilis. Beberapa dibuat khusus untuk konteks Indonesia: `sensor` menyamarkan NIK, KK, NPWP, dan foto KTP; `cekdulu` mengecek tautan, APK, nomor HP, dan rekening yang dicurigai penipuan. Instalasi lewat Homebrew, `go install`, atau binary siap pakai di halaman release masing-masing.

## About this repo

This repository holds the landing page ([`site/`](site)) only. Code, issues, and releases live in each tool's repository. Homebrew formulae live in [Emil-02/homebrew-tap](https://github.com/Emil-02/homebrew-tap).

`node --test tests/` checks that local links and anchors resolve, that every copy button copies the command it shows, and that every `brew install` command has a formula in the tap's `tools.json` (set `TAP_DIR` if the tap is not cloned next to this repo).

Built by [Emil Rahmat (Amboyy)](https://github.com/Emil-02). [MIT](LICENSE).

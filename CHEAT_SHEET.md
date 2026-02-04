# ⚡ one-image-optimizer - Quick Cheat Sheet

## 📦 Installation (3 Steps)

```bash
# 1. Install
npm install one-image-optimizer

# 2. Edit config file (auto-created)
# Open: one-image-optimizer.config.js
# Change: ROOT_FOLDER: './your/images/folder'

# 3. Run
npx one-image-optimizer
```

---

## 🎯 Commands

```bash
# Full optimization (compress + rename + webp)
npx one-image-optimizer

# Compress images only
npx oio-compress

# Convert to WebP only
npx oio-webp

# Rename images only
npx oio-rename

# Empty folders (⚠️ destructive!)
npx oio-empty
```

---

## ⚙️ Config File

```javascript
// one-image-optimizer.config.js
module.exports = {
  ROOT_FOLDER: './assets/images',  // 👈 Change this!
  COMPRESS_THRESHOLD_MB: 1,
  MAX_WIDTH: 1920,
  MAX_HEIGHT: 1080,
  WEBP_QUALITY: 80,
  JPEG_QUALITY: 75
};
```

---

## 🌍 Global Install (Optional)

```bash
# Install globally
npm install -g one-image-optimizer

# Use without npx
one-image-optimizer
oio-compress
oio-webp
```

---

## 💡 Common Paths

```javascript
ROOT_FOLDER: './assets/images'      // React/Vue
ROOT_FOLDER: './public/images'      // Next.js
ROOT_FOLDER: './src/assets'         // Angular
ROOT_FOLDER: './static/images'      // Gatsby
ROOT_FOLDER: './content/images'     // Hugo/Jekyll
```

---

## 🔧 Troubleshooting

```bash
# Config not found?
npm install one-image-optimizer

# Commands not working?
npm install one-image-optimizer@latest

# Update package
npm update one-image-optimizer
```

---

## 📊 What It Does

| Command | Action |
|---------|--------|
| `one-image-optimizer` | Compress → Rename → WebP |
| `oio-compress` | Compress images > 1MB |
| `oio-webp` | Convert to WebP format |
| `oio-rename` | Rename based on folder |
| `oio-empty` | Delete all files (⚠️) |

---

**That's all you need to know!** 🚀

For detailed docs, see: `HOW_TO_USE.md` or `README.md`

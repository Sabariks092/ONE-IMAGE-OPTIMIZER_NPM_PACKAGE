# 🚀 Quick Start Guide - one-image-optimizer

## Installation

```bash
npm install one-image-optimizer
```

## Setup

After installation, edit the auto-generated config file:

```javascript
// one-image-optimizer.config.js
module.exports = {
  ROOT_FOLDER: './assets/images',  // 👈 Change this to your images folder
  COMPRESS_THRESHOLD_MB: 1,
  MAX_WIDTH: 1920,
  MAX_HEIGHT: 1080,
  WEBP_QUALITY: 80,
  JPEG_QUALITY: 75,
  IMAGE_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.tiff']
};
```

## Usage

### Full Optimization (Recommended)

Run all steps in sequence:

```bash
npx one-image-optimizer
```

This will:
1. ✅ Compress images > 1MB
2. ✅ Rename based on folder names
3. ✅ Convert to WebP format

### Individual Commands

```bash
# Compress only
npx oio-compress

# Convert to WebP only
npx oio-webp

# Rename only
npx oio-rename

# Empty folders (⚠️ destructive!)
npx oio-empty
```

## Global Installation (Optional)

For shorter commands:

```bash
npm install -g one-image-optimizer

# Then use without npx:
one-image-optimizer
oio-compress
oio-webp
oio-rename
```

## Common Issues

### Config file not found
```bash
# Reinstall to recreate config
npm install one-image-optimizer
```

### Commands not working
```bash
# Update to latest version
npm install one-image-optimizer@latest

# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
```

### Path does not exist
- Check `ROOT_FOLDER` in config points to a valid directory
- Use relative paths from project root (e.g., `./assets/images`)

---

**Need help?** Check the full [README.md](README.md) for detailed documentation.

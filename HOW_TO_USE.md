# 📖 How to Install and Use one-image-optimizer

## 🚀 Simple Installation & Usage Guide

### Step 1: Install the Package

In your project directory, run:

```bash
npm install one-image-optimizer
```

**That's it!** The package will:
- ✅ Install automatically
- ✅ Create a config file: `one-image-optimizer.config.js`

---

### Step 2: Configure Your Image Folder

Open the auto-created config file and set your images folder:

```javascript
// one-image-optimizer.config.js
module.exports = {
  ROOT_FOLDER: './assets/images',  // 👈 CHANGE THIS to your images folder
  COMPRESS_THRESHOLD_MB: 1,
  MAX_WIDTH: 1920,
  MAX_HEIGHT: 1080,
  WEBP_QUALITY: 80,
  JPEG_QUALITY: 75,
  IMAGE_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.tiff']
};
```

**Example paths:**
- `'./assets/images'` - If your images are in `assets/images` folder
- `'./public/images'` - If your images are in `public/images` folder
- `'./src/assets'` - If your images are in `src/assets` folder

---

### Step 3: Run the Commands

#### Option A: Full Optimization (Recommended)

Run all optimization steps at once:

```bash
npx one-image-optimizer
```

This will:
1. ✅ Compress all images larger than 1MB
2. ✅ Rename images based on their folder names
3. ✅ Convert all images to WebP format

You'll be asked to confirm before it starts.

#### Option B: Individual Commands

Run specific tasks:

```bash
# Compress images only
npx oio-compress

# Convert to WebP only
npx oio-webp

# Rename images only
npx oio-rename

# Empty folders (⚠️ CAREFUL - this deletes files!)
npx oio-empty
```

---

## 📋 Complete Example

Let's say you have a React project with images in `public/images`:

```bash
# 1. Navigate to your project
cd my-react-app

# 2. Install the package
npm install one-image-optimizer

# 3. Edit the config file
# Open: one-image-optimizer.config.js
# Change: ROOT_FOLDER: './public/images'

# 4. Run optimization
npx one-image-optimizer

# 5. Done! Your images are optimized ✅
```

---

## 🎯 Real-World Usage Examples

### Example 1: E-commerce Website

```bash
# Your project structure:
my-shop/
├── public/
│   └── products/
│       ├── shoes/
│       ├── shirts/
│       └── accessories/

# Install
npm install one-image-optimizer

# Configure
# Set ROOT_FOLDER: './public/products'

# Run
npx one-image-optimizer
```

### Example 2: Portfolio Website

```bash
# Your project structure:
portfolio/
├── src/
│   └── assets/
│       └── gallery/

# Install
npm install one-image-optimizer

# Configure
# Set ROOT_FOLDER: './src/assets/gallery'

# Run
npx oio-compress  # Just compress, don't convert to WebP
```

### Example 3: Blog with Multiple Image Folders

```bash
# Your project structure:
blog/
├── content/
│   ├── posts/
│   │   └── images/
│   └── authors/
│       └── photos/

# Install once
npm install one-image-optimizer

# Optimize posts images
# Edit config: ROOT_FOLDER: './content/posts/images'
npx one-image-optimizer

# Then optimize author photos
# Edit config: ROOT_FOLDER: './content/authors/photos'
npx one-image-optimizer
```

---

## 🔄 Workflow Tips

### Daily Workflow

```bash
# Add new images to your folder
# Then run:
npx oio-compress  # Quick compression

# Or for full optimization:
npx one-image-optimizer
```

### Before Deployment

```bash
# Optimize all images before deploying:
npx one-image-optimizer

# Then build and deploy:
npm run build
npm run deploy
```

### Batch Processing

```bash
# Process different folders one by one:
npx oio-compress   # Compress first
npx oio-rename     # Then rename
npx oio-webp       # Finally convert to WebP
```

---

## 🌍 Global Installation (Optional)

If you use this tool frequently across multiple projects:

```bash
# Install globally
npm install -g one-image-optimizer

# Now use shorter commands (no npx needed):
one-image-optimizer
oio-compress
oio-webp
oio-rename
```

**Benefits:**
- ✅ Shorter commands
- ✅ Available in any directory
- ✅ No need to type `npx` every time

---

## ⚙️ Configuration Options Explained

```javascript
module.exports = {
  // Main folder containing your images
  ROOT_FOLDER: './assets/images',
  
  // Compress images larger than this size (in MB)
  COMPRESS_THRESHOLD_MB: 1,
  
  // Maximum width for compressed images (pixels)
  MAX_WIDTH: 1920,
  
  // Maximum height for compressed images (pixels)
  MAX_HEIGHT: 1080,
  
  // WebP quality (0-100, higher = better quality, larger file)
  WEBP_QUALITY: 80,
  
  // JPEG quality (0-100, higher = better quality, larger file)
  JPEG_QUALITY: 75,
  
  // Supported image formats
  IMAGE_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.tiff']
};
```

### Customization Examples:

**High Quality (Larger Files):**
```javascript
WEBP_QUALITY: 90,
JPEG_QUALITY: 85,
```

**Maximum Compression (Smaller Files):**
```javascript
WEBP_QUALITY: 60,
JPEG_QUALITY: 60,
```

**4K Images:**
```javascript
MAX_WIDTH: 3840,
MAX_HEIGHT: 2160,
```

**Mobile-Optimized:**
```javascript
MAX_WIDTH: 1080,
MAX_HEIGHT: 1920,
```

---

## 🛠️ Troubleshooting

### Issue: "Config file not found"

**Solution:**
```bash
# Reinstall to recreate config
npm install one-image-optimizer
```

### Issue: "Path does not exist"

**Solution:**
- Check that `ROOT_FOLDER` in config points to a valid directory
- Use relative paths from your project root
- Example: `./assets/images` NOT `assets/images`

### Issue: "Commands not working"

**Solution:**
```bash
# Update to latest version
npm install one-image-optimizer@latest

# Or reinstall
npm uninstall one-image-optimizer
npm install one-image-optimizer
```

### Issue: "Permission errors on Windows"

**Solution:**
- Close any programs viewing the images
- Run terminal as administrator (if needed)
- The tool has built-in Windows file lock handling

---

## 📊 What Each Command Does

### `npx one-image-optimizer`
- Runs ALL optimization steps in sequence
- Asks for confirmation before starting
- Best for: First-time optimization, complete cleanup

### `npx oio-compress`
- Only compresses images larger than threshold
- Resizes if needed
- Best for: Regular maintenance, new image batches

### `npx oio-webp`
- Converts all images to WebP format
- Deletes original files after conversion
- Best for: Web performance optimization

### `npx oio-rename`
- Renames images based on folder names
- Format: `{foldername}image1.jpg`, `{foldername}image2.jpg`
- Best for: Organizing images, SEO-friendly names

### `npx oio-empty`
- ⚠️ **DESTRUCTIVE!** Deletes all files in folders
- Keeps folder structure
- Best for: Cleaning up before fresh import

---

## ✅ Quick Reference

| Task | Command |
|------|---------|
| Install | `npm install one-image-optimizer` |
| Full optimization | `npx one-image-optimizer` |
| Compress only | `npx oio-compress` |
| WebP only | `npx oio-webp` |
| Rename only | `npx oio-rename` |
| Empty folders | `npx oio-empty` |
| Global install | `npm install -g one-image-optimizer` |
| Update | `npm install one-image-optimizer@latest` |

---

## 🎉 You're Ready!

**3 Simple Steps:**
1. `npm install one-image-optimizer`
2. Edit `one-image-optimizer.config.js` (set your folder)
3. Run `npx one-image-optimizer`

**That's it!** Your images are optimized! 🚀

---

**Need more help?** Check out:
- `README.md` - Full documentation
- `QUICK_START.md` - Quick reference guide

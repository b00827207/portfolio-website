# Image Setup Guide

## Headshot Image

Your professional headshot should be placed at:
```
/public/images/headshot.jpg
```

### Steps:
1. Create the `/public/images/` directory if it doesn't exist
2. Save your headshot image as `headshot.jpg` in that directory
3. Image specs:
   - **Format**: JPG or PNG
   - **Dimensions**: 400x500px (portrait aspect ratio recommended)
   - **File size**: Optimized (aim for < 200KB)
   - **Quality**: Professional headshot

### Image Optimization Tips:
- Use a tool like TinyPNG or Squoosh to compress
- Ensure consistent lighting and neutral background
- Square or portrait orientation works best

## Project Images (Optional)

If you want to add project thumbnail images:
```
/public/images/projects/
  - marselia-strategy.jpg
  - comtesse-du-barry.jpg
  - iot-fault-detection.jpg
  - connexxion.jpg
```

## Dashboard Screenshots

The dashboard embeds are already configured at:
- https://marselia-strategy.netlify.app/
- https://comtesse-du-barry-stratergy.netlify.app/

No action needed—they're embedded via iframe.

---

Once images are added, run:
```bash
npm run dev
```

The portfolio will automatically load and optimize images using Next.js Image component.

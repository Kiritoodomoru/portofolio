# Minimalist Editorial Creative Portfolio

A lightweight, zero-build-step editorial portfolio for showcasing **Graphic Design**, **Photography**, and **Film & Video**.

## Folder Structure

```text
editorial-portfolio/
├── index.html                   # Semantic HTML structure
├── css/
│   └── styles.css               # Editorial design system & responsive layouts
├── js/
│   ├── data.js                  # ALL editable text, projects, links, and asset paths
│   └── app.js                   # Rendering, filtering, lightbox, and screening modal
└── assets/
    ├── hero/                    # Full-screen hero landscape photograph
    ├── graphic-design/          # Book covers, posters, branding, spreads, banners
    ├── photography/             # Portrait or personal studio photograph
    └── film/                    # 16:9 film thumbnails and optional local .mp4 videos
```

## How to Insert Your Own Content

### 1. Personal Details & Copy
Open `js/data.js` and edit:
- `site.name`, `site.title`, `site.copyrightYear`, `site.location`
- `hero.intro` (and `hero.greeting` if you ever want to change `你好`)
- `photography.paragraphs` and `photography.notes`
- `contact.email` and `contact.socials`

### 2. Photographs & Artwork
Replace the placeholder images directly (keeping the same filenames for instant swap, or update the path in `js/data.js`):
- **Hero landscape**: `assets/hero/hero-landscape.jpg` (recommended 16:9, ≥ 1920px wide, darker left third helps `你好` read cleanly).
- **Graphic design pieces**: `assets/graphic-design/` — original aspect ratios (portrait, landscape, square) are preserved automatically. To add a new project, append an object to `graphicDesign.projects` in `js/data.js` and set its `width` and `height`.
- **Photography / About portrait**: `assets/photography/portrait-placeholder.jpg` (recommended 3:4 or 4:5 portrait).

### 3. Film & Video Projects
1. Drop your 16:9 thumbnail still into `assets/film/` and point `thumbnail` in `film.projects` (`js/data.js`) to it.
2. Attach the video using **either**:
   - **Local MP4**: place the file in `assets/film/` and set `videoSrc: "assets/film/your-film.mp4"`, **or**
   - **Vimeo / YouTube embed**: set `embedUrl: "https://player.vimeo.com/video/YOUR_ID"` or `"https://www.youtube.com/embed/YOUR_ID"`.

## Running Locally

Open `index.html` directly in a browser, or run a local static server from this folder:

```bash
python3 -m http.server 8000
```

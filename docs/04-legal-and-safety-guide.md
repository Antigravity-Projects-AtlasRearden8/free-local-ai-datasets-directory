# Legal and Safety Guide for Local AI Datasets

One of the biggest hidden traps for beginners learning local AI is downloading "free" datasets from random forum posts, Telegram channels, or sketchy PDF mirrors. Even if you are only running models on your own laptop, starting with clean, legal data saves you from malware, broken encodings, and copyright headaches if you ever share or publish your project.

## 1. Plain-English License Cheat Sheet

Every dataset in this directory uses one of these well-known, transparent licenses:

- **Public Domain (Project Gutenberg, U.S. Government Works):** No copyright restrictions. You can read, chunk, modify, and redistribute these files freely. (Note: Project Gutenberg's *trademark* has rules if you redistribute unmodified files with their name, so stripping or respecting their header as instructed on their site is good practice.)
- **CC0 (Creative Commons Zero):** The creator waived all copyright. Treat it like public domain—safe for personal, educational, and commercial demos.
- **CC BY 4.0 / CC BY-SA 4.0:** Free to use and share, even commercially, as long as you give credit (**BY** = attribution) and, for **SA** (ShareAlike), keep the same license on derivative works.
- **CC BY-NC 3.0:** Free for personal and educational use, but **NC** means **Non-Commercial**—do not bundle it into a paid product.
- **Apache 2.0:** Permissive open-source license; safe for personal, educational, and commercial use with attribution.

## 2. Why Avoid Sketchy Scrapes?

1. **Malware & disguised files:** Random "free PDF" sites often bundle executables or malicious scripts. Official repositories like Project Gutenberg, IETF, NIST, and UCI Machine Learning Repository serve plain text, CSV, or well-known archives.
2. **Garbage text:** Scraped web dumps are full of navigation menus, cookie banners, and broken UTF-8 characters (`â€™`), which ruin embedding quality and make you think your local model is broken.
3. **Reproducibility:** When you build a tutorial, demo, or open-source repo, linking to a stable, legal source means anyone following your steps can download the exact same file.

## 3. Keeping Local AI Private

Even though local models like Ollama run offline on your machine, always double-check what you put into your test folders:
- Never mix personal tax returns, medical records, or API keys into a sample dataset folder you plan to screenshot or commit to Git.
- Keep a dedicated `sample-datasets/` folder containing only public, non-sensitive files like the ones in our [Dataset Catalog](02-dataset-catalog.md).

Return to [Getting Started with Local RAG](01-getting-started-local-rag.md) or open the [interactive directory](../site/index.html).

> **Tip:** Before sharing any local RAG demo video or screenshot, double-check that your workspace only contains public-domain or openly licensed sample files—never personal notes, client records, or `.env` files.


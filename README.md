# Free Local AI Datasets Directory

Curated by **Asdale Dynamics, LLC**

A clean, beginner-friendly directory of **free, legal, ready-to-ingest sample datasets** (public-domain books, open QA, and tabular CSVs) for learners testing local RAG, **Ollama**, **Open WebUI**, **LM Studio**, and **AnythingLLM**—without hunting sketchy links or downloading multi-gigabyte Parquet dumps.

Includes:
- **Interactive Static Site ([site/index.html](site/index.html))**: Filter datasets by **Category**, **Format** (`TXT`, `Markdown`, `JSONL`, `CSV`), **Size** (`Tiny < 100 KB`, `Small 100 KB–1 MB`, `Medium 1–10 MB`), and keyword search. Works 100% offline.
- **Plain-English Guides ([docs/](docs/01-getting-started-local-rag.md))**: Step-by-step instructions for picking a starter dataset, chunking different formats, and avoiding licensing traps.

## Documentation

- [Getting Started with Local RAG and Sample Datasets](docs/01-getting-started-local-rag.md)
- [Curated Dataset Catalog](docs/02-dataset-catalog.md)
- [Preparing and Chunking Datasets for Local RAG](docs/03-preparing-and-chunking.md)
- [Legal and Safety Guide for Local AI Datasets](docs/04-legal-and-safety-guide.md)

## Usage

### 1. Browse the Interactive Directory Locally

Serve the static `site/` folder with Python (no build step or npm install required):

```bash
cd site
python3 -m http.server 8080
```

Then open <http://localhost:8080> in your browser.

### 2. Download a Starter Dataset and Test with Ollama

```bash
# Download Alice's Adventures in Wonderland (170 KB, Public Domain)
curl -L https://www.gutenberg.org/cache/epub/11/pg11.txt -o alice.txt

# Pull a fast local chat model and embedding model
ollama pull llama3.2:3b
ollama pull nomic-embed-text
```

Upload `alice.txt` into Open WebUI, AnythingLLM, or your local RAG script and ask:
> *"According to the text, what does the White Rabbit pull out of his waistcoat-pocket?"*

### 3. Run the Automated Verification Tests

```bash
node --test
```

## License

MIT License — see [LICENSE](LICENSE) for details.
Copyright (c) 2026 Asdale Dynamics, LLC.

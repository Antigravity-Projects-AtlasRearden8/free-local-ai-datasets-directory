# Preparing and Chunking Datasets for Local RAG

Downloading a clean file is half the battle. The other half is making sure your local RAG tool—whether that is **Open WebUI**, **AnythingLLM**, **LangChain**, or a custom **Ollama** script—chunks the text in a way that actually preserves meaning.

## 1. Strip Boilerplate Headers and Footers

Project Gutenberg `.txt` files are wonderful, but they always include a legal header at the top (`*** START OF THE PROJECT GUTENBERG EBOOK ... ***`) and a license footer at the bottom. If you leave those in, your vector database will index dozens of chunks full of copyright boilerplate, and sometimes a vague query like *"Who wrote this?"* will retrieve the Project Gutenberg legal notice instead of the title page.

You can trim those in seconds using standard command-line tools or any text editor:

```bash
# Inspect the first 40 lines to find where the book actually starts
head -n 40 alice.txt
```

Once you see the `*** START OF THE PROJECT GUTENBERG EBOOK ***` line, you can either delete those lines in your editor or keep them out of your RAG folder.

## 2. Choose Chunk Sizes That Match the Format

Different file formats behave very differently when sliced into chunks:

| Format | Recommended Chunk Size | Overlap | Why |
| :--- | :--- | :--- | :--- |
| **TXT (Books)** | 500–800 characters | 100 chars | Keeps paragraphs intact without mixing unrelated scenes. |
| **Markdown** | Split by `#` / `##` headings | 50–100 chars | Headings carry crucial context; splitting on headings prevents orphan paragraphs. |
| **JSONL (QA)** | 1 JSON object per chunk | 0 | Each line is already a self-contained record. Never split a JSON line in half! |
| **CSV (Tables)** | 10–25 rows per chunk (with header repeated) | 0 | A chunk of CSV rows without the column header row is meaningless to an LLM. |

## 3. Why CSVs Need Special Care

If you drop a raw 60 KB CSV into a generic text splitter, row 200 might end up in a chunk like:

```text
200,0,2,"Yrois, Miss. Henriette",female,24,0,0,248747,13,,S
```

Without the header row (`PassengerId,Survived,Pclass,Name,Sex,Age,...`), the model has to guess what `0,2` and `13` mean.

Two easy fixes:
1. **For tiny CSVs (like Iris at 4 KB):** Do not chunk at all. Paste the whole file into the prompt.
2. **For larger CSVs:** Convert each row into a readable sentence or Markdown table with headers repeated, or use a local tool-calling setup (like DuckDB or Pandas) instead of vector search.

## 4. Verify Retrieval Before Blaming the Model

When a local 3B or 7B model gives a wrong answer on your dataset, 80% of the time the model is fine—the **retrieval** step just handed it the wrong chunk.

Before switching models:
- Check which chunks were actually retrieved for your query.
- Make sure your embedding model (e.g., `nomic-embed-text` in Ollama) is running and matches the index.
- Test with a tiny, unambiguous question from the [Dataset Catalog](02-dataset-catalog.md) first.

Next, read the [Legal and Safety Guide](04-legal-and-safety-guide.md) to understand why sticking to public-domain and openly licensed data protects your projects.

## 5. Troubleshooting Common Local RAG Mistakes

Even with a clean dataset, beginners often run into the same four hiccups. Here is how to spot and fix each one quickly:

### Mistake 1: Asking Broad Summary Questions Too Early
Vector search works by matching *similarity* between your question and individual chunks. If you upload *The Adventures of Sherlock Holmes* (590 KB) and ask *"Summarize the whole book,"* the retriever only grabs the top 3 or 4 chunks—maybe 1,500 characters out of 590,000—and the model tries to guess the rest.
- **Fix:** Test with **specific, localizable questions** first (e.g., *"What is the name of the king in A Scandal in Bohemia?"*). Once specific fact retrieval works, you can test map-reduce or full-document summarization.

### Mistake 2: Mismatched Embedding Models
Every vector index is tied to the exact embedding model that created it. If you index `alice.txt` using `nomic-embed-text` and later switch your settings to `mxbai-embed-large` without re-indexing, your search results will be random noise.
- **Fix:** Whenever you change embedding models or chunk sizes, delete the old collection and re-index from scratch. With a 170 KB file, re-indexing takes two seconds.

### Mistake 3: Forgetting System Prompt Guardrails
By default, a helpful chat model wants to answer your question using its training data—even if the answer is not in your uploaded file. That makes it look like RAG is working when the model is actually ignoring your documents.
- **Fix:** Add a strict instruction to your system prompt during testing: *"Answer ONLY using the provided context. If the answer is not in the context, say 'I could not find that in the provided documents.'"* Then test it with the *SQuAD v2.0 Dev Sample* to verify it refuses unanswerable questions.

### Mistake 4: Hidden Encoding or PDF Artifacts
If you ever convert your own notes or PDFs into `.txt` or `.md`, watch out for broken line breaks, hyphenated words split across lines (`infor-\nmation`), or garbled quotes. Plain-text datasets from Project Gutenberg, IETF, and UCI are already UTF-8 clean, which is why they make such reliable baselines.


# Getting Started with Local RAG and Sample Datasets

If you have ever installed **Ollama**, **Open WebUI**, **LM Studio**, or **AnythingLLM** on your laptop, you have probably hit the same wall right after your first chat:

*"Okay, the model works. Now how do I test it on my own documents?"*

That is where **Retrieval-Augmented Generation (RAG)** comes in. Instead of expecting a local model to memorize everything, RAG lets you hand the model a folder of files. When you ask a question, your local tool searches those files, grabs the most relevant paragraphs, and hands them to the model as context.

The problem is that most tutorials tell you to "just grab a dataset from Hugging Face," and suddenly you are staring at a 12-gigabyte `.parquet` archive that requires a Python script just to read. You do not need 12 gigabytes to learn how local RAG works. You need one clean, legal, human-readable file under 1 megabyte.

## Why Start Small?

When you are learning local RAG on a consumer laptop, small files are your superpower:

1. **Fast feedback:** Indexing a 170 KB `.txt` file takes two seconds. Indexing a 500 MB PDF dump can lock up your CPU for twenty minutes.
2. **Easy debugging:** If your model gives a weird answer, you can open a 60 KB CSV or a 200 KB novel in any text editor and see *exactly* what the chunker saw.
3. **Zero guesswork:** You already know what is inside *Alice's Adventures in Wonderland* or a 150-row Iris CSV, so you can immediately tell whether the model is retrieving real facts or making things up.

## Picking Your First Test File

Match your first download to what you want to test:

- **Testing basic text chunking and Q&A?** Start with a **Public-Domain Book** in `.txt` format, such as *Alice's Adventures in Wonderland* (170 KB) or *Meditations* (240 KB).
- **Testing whether your model hallucinates?** Use an **Open QA** file like the *SQuAD v2.0 Dev Sample* (85 KB), which includes questions that intentionally have no answer in the text.
- **Testing structured tables or tool-calling?** Grab a **Tabular CSV** like *Iris Flower Measurements* (4 KB) or the *Titanic Passenger Manifest* (60 KB).

See the full [Dataset Catalog](02-dataset-catalog.md) for all 12 curated datasets, or open the interactive filterable directory in [../site/index.html](../site/index.html).

## A 5-Minute Local RAG Sanity Check

You do not need a complicated stack to run your first test. Here is a simple workflow using **Ollama** and a plain-text file:

1. **Download a clean starter file** (for example, *Alice's Adventures in Wonderland* from Project Gutenberg):

   ```bash
   curl -L https://www.gutenberg.org/cache/epub/11/pg11.txt -o alice.txt
   ```

2. **Check the file size and first few lines** so you know it downloaded cleanly and is not an HTML error page:

   ```bash
   ls -lh alice.txt
   head -n 20 alice.txt
   ```

3. **Pull a fast local model and an embedding model** in Ollama:

   ```bash
   ollama pull llama3.2:3b
   ollama pull nomic-embed-text
   ```

4. **Upload `alice.txt` into your local RAG tool** (Open WebUI, AnythingLLM, or your own script) and ask a specific question:
   > *"According to the text, what does the White Rabbit pull out of his waistcoat-pocket?"*

If the model answers **"a watch"** and cites the opening chapter, your local embedding + retrieval pipeline is working. If it invents something else, your chunking or retrieval step needs tuning—and you caught it in 30 seconds instead of 30 minutes.

## Next Steps

- Browse every dataset by size and format in the [Dataset Catalog](02-dataset-catalog.md).
- Learn how to clean headers and choose chunk sizes in [Preparing and Chunking Datasets](03-preparing-and-chunking.md).
- Check copyright and licensing rules in the [Legal and Safety Guide](04-legal-and-safety-guide.md).

## Quick-Start Recipes for Popular Local Tools

No matter which local AI app you prefer, these same starter files work out of the box:

- **Open WebUI:** Open **Workspace → Documents**, click **Upload**, and drop in `alice.txt` or `titanic.csv`. In a new chat, type `#` to attach that document collection and ask your test question.
- **AnythingLLM:** Create a new workspace, click the **Upload** icon, drag in `meditations.txt` or `rfc9110.txt`, and click **Move to Workspace → Save and Embed**. Use **Pin** if you want the entire tiny file included in every prompt.
- **LM Studio (with local RAG plugins or Python):** Point your local folder loader at a directory containing only `iris.csv` (4 KB) first. Because it is tiny, you can verify your prompt template and JSON formatting before indexing larger books.
- **Command-Line Ollama + Python:** If you are writing your own 30-line LangChain or LlamaIndex script, start with `alice.txt` (170 KB) and `nomic-embed-text`. You will get instant feedback on chunk overlap and top-k retrieval without waiting minutes for embeddings to compute.


# Curated Dataset Catalog

Every dataset in this catalog is **free**, **legal**, and **ready for local AI testing** without creating accounts, scraping sketchy websites, or wrestling with multi-gigabyte archives. You can also filter this exact list interactively in the [static HTML directory](../site/index.html).

## Size & Format Quick Guide

- **Tiny (< 100 KB):** Instant indexing; fits inside a single prompt window for zero-chunking sanity checks.
- **Small (100 KB – 1 MB):** The sweet spot for testing chunking, overlap, and embedding quality on a laptop.
- **Medium (1 MB – 10 MB):** Good for stress-testing retrieval speed and multi-document filtering once your pipeline works.

---

## 1. Public-Domain Books & Open Texts

### Alice's Adventures in Wonderland
- **Format:** TXT | **Size:** 170 KB (Small) | **License:** Public Domain (Project Gutenberg)
- **Source:** <https://www.gutenberg.org/cache/epub/11/pg11.txt>
- **Why it is great:** Twelve short chapters with memorable, unambiguous facts. If your RAG setup confuses the Mad Hatter with the March Hare, you will spot it immediately.
- **Test prompt:** *"According to the text, what does the White Rabbit pull out of his waistcoat-pocket?"*

### The Adventures of Sherlock Holmes
- **Format:** TXT | **Size:** 590 KB (Small) | **License:** Public Domain (Project Gutenberg)
- **Source:** <https://www.gutenberg.org/cache/epub/1661/pg1661.txt>
- **Why it is great:** Twelve separate detective stories in one file. This is an ideal test for whether your chunker and vector store keep clues from *A Scandal in Bohemia* separate from *The Red-Headed League*.
- **Test prompt:** *"In 'A Scandal in Bohemia', what is the name of the king who visits Sherlock Holmes?"*

### Meditations by Marcus Aurelius
- **Format:** TXT | **Size:** 240 KB (Small) | **License:** Public Domain (Project Gutenberg)
- **Source:** <https://www.gutenberg.org/cache/epub/2680/pg2680.txt>
- **Why it is great:** Short, numbered philosophical reflections. Unlike detective stories, philosophy relies on concepts rather than proper nouns—making it a great test of **semantic search** vs. keyword search.
- **Test prompt:** *"What does Marcus Aurelius say about dealing with difficult people in the morning?"*

### Frankenstein; Or, The Modern Prometheus
- **Format:** TXT | **Size:** 440 KB (Small) | **License:** Public Domain (Project Gutenberg)
- **Source:** <https://www.gutenberg.org/cache/epub/84/pg84.txt>
- **Why it is great:** An epistolary novel (letters within letters). Useful for testing whether your RAG pipeline preserves speaker context when narrators shift.
- **Test prompt:** *"Who is Robert Walton writing his letters to at the beginning of the book?"*

### IETF RFC 9110: HTTP Semantics
- **Format:** Markdown / Plain Text | **Size:** 620 KB (Small) | **License:** IETF Trust Legal Provisions (Open Standard)
- **Source:** <https://www.rfc-editor.org/rfc/rfc9110.txt>
- **Why it is great:** Real-world technical specification with numbered sections, status codes, and formal definitions. Great for testing technical documentation RAG.
- **Test prompt:** *"What is the difference between HTTP 401 Unauthorized and 403 Forbidden?"*

### NIST AI Risk Management Framework (Excerpt)
- **Format:** Markdown | **Size:** 310 KB (Small) | **License:** Public Domain (U.S. Government Work)
- **Source:** <https://www.nist.gov/itl/ai-risk-management-framework>
- **Why it is great:** Cleanly structured policy and governance document with clear headings, ideal for testing heading-aware Markdown chunking.
- **Test prompt:** *"What are the four core functions of the NIST AI Risk Management Framework?"*

---

## 2. Open Question-Answering (QA) Datasets

### SQuAD v2.0 Dev Sample (100 Questions)
- **Format:** JSONL | **Size:** 85 KB (Tiny) | **License:** CC BY-SA 4.0
- **Source:** <https://rajpurkar.github.io/SQuAD-explorer/>
- **Why it is great:** Includes *unanswerable* questions paired with Wikipedia paragraphs. Use it to test whether your local model obeys "say I don't know if it's not in the context."
- **Test prompt:** *"Answer only from the provided context. If the answer is not present, reply 'Not in context'."*

### SciQ Elementary & High School Science QA
- **Format:** JSONL | **Size:** 2.8 MB (Medium) | **License:** CC BY-NC 3.0
- **Source:** <https://allenai.org/data/sciq>
- **Why it is great:** Crowdsourced science questions with supporting textbook paragraphs. Great for benchmarking 3B–8B local models on grounded explanations.
- **Test prompt:** *"Using the support paragraph, explain why the correct multiple-choice option is right."*

### TriviaQA Unfiltered Subset
- **Format:** JSONL | **Size:** 4.5 MB (Medium) | **License:** Apache 2.0
- **Source:** <https://nlp.cs.washington.edu/triviaqa/>
- **Why it is great:** Factoid question-answer pairs with evidence snippets, useful for measuring exact-entity recall.
- **Test prompt:** *"Extract the exact entity name that answers the trivia question based on the snippet."*

---

## 3. Tabular CSVs

### Iris Flower Measurements (150 Rows)
- **Format:** CSV | **Size:** 4 KB (Tiny) | **License:** CC0 / Public Domain
- **Source:** <https://archive.ics.uci.edu/ml/datasets/iris>
- **Why it is great:** At 4 KB, the entire dataset fits inside a single prompt. Use it as a zero-chunking sanity check to verify your local model can read comma-separated columns.
- **Test prompt:** *"Which species has the longest average petal length in this dataset?"*

### Titanic Passenger Manifest (Clean CSV)
- **Format:** CSV | **Size:** 60 KB (Tiny) | **License:** CC0 / Public Domain
- **Source:** <https://raw.githubusercontent.com/datasciencedojo/datasets/master/titanic.csv>
- **Why it is great:** 891 rows with clean headers (`PassengerId`, `Survived`, `Pclass`, `Name`, `Age`, `Fare`). Great for testing CSV-to-Markdown conversion or local Python/SQL tool-calling.
- **Test prompt:** *"Summarize the survival rate by passenger class based on this CSV."*

### World Cities & Countries Sample CSV
- **Format:** CSV | **Size:** 1.9 MB (Medium) | **License:** CC BY 4.0 (SimpleMaps Basic)
- **Source:** <https://simplemaps.com/data/world-cities>
- **Why it is great:** Clean city names, coordinates, and population counts. Good for testing structured filtering on medium-sized tables.
- **Test prompt:** *"List the top 5 most populous cities in Japan from this table."*

---

For tips on cleaning boilerplate headers and choosing chunk sizes, continue to [Preparing and Chunking Datasets](03-preparing-and-chunking.md).

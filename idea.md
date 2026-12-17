Problem: Learners setting up local RAG with Ollama or Open WebUI need small, clean, legal sample files to test chunking and retrieval, but end up wasting an hour downloading multi-gigabyte HuggingFace Parquet dumps or clicking sketchy PDF sites just to get a 200 KB text file.
Who: Beginners and hobbyists running local LLMs (Ollama, LM Studio, Open WebUI, AnythingLLM) on consumer laptops who want safe, ready-to-ingest test datasets.
Today: They search Reddit or GitHub for sample files, manually copy-paste Wikipedia articles into .txt files, or download huge Kaggle/HuggingFace archives they have to convert with Python before they can even run their first RAG query.
Alternatives: Hugging Face Datasets Hub (overwhelming for beginners, mostly massive Parquet/Arrow repos requiring Python scripts); Kaggle Datasets (requires account/login, mostly ML competition CSVs rather than clean RAG text/QA).
Why this wins: Zero-login, offline-friendly static directory and Markdown guide curating only small, legal, clean datasets (public-domain books, open QA, tabular CSVs) with instant size/format filtering and copy-paste curl/Ollama test commands.
VERDICT: BUILD

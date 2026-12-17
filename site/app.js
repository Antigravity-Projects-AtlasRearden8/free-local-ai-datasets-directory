const state = {
  datasets: [],
  search: "",
  category: "all",
  format: "all",
  size: "all",
};

const els = {
  search: document.getElementById("search-input"),
  category: document.getElementById("category-filter"),
  format: document.getElementById("format-filter"),
  size: document.getElementById("size-filter"),
  reset: document.getElementById("reset-filters"),
  count: document.getElementById("results-count"),
  grid: document.getElementById("dataset-grid"),
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function matchesFilters(item) {
  if (state.category !== "all" && item.category !== state.category) {
    return false;
  }
  if (state.format !== "all" && item.format !== state.format) {
    return false;
  }
  if (state.size !== "all" && item.sizeBucket !== state.size) {
    return false;
  }
  if (state.search.trim() !== "") {
    const q = state.search.trim().toLowerCase();
    const haystack = [
      item.title,
      item.category,
      item.format,
      item.license,
      item.description,
      item.bestFor,
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(q)) {
      return false;
    }
  }
  return true;
}

function render() {
  const filtered = state.datasets.filter(matchesFilters);
  els.count.textContent = `Showing ${filtered.length} of ${state.datasets.length} datasets`;

  if (filtered.length === 0) {
    els.grid.innerHTML = `
      <div class="empty-state">
        <p>No datasets match your current filters. Try clearing one or resetting filters.</p>
      </div>
    `;
    return;
  }

  els.grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <h2>${escapeHtml(item.title)}</h2>
        <div class="badges">
          <span class="badge badge-format">${escapeHtml(item.format)}</span>
          <span class="badge">${escapeHtml(item.sizeLabel)}</span>
          <span class="badge">${escapeHtml(item.category)}</span>
        </div>
        <p>${escapeHtml(item.description)}</p>
        <div class="meta-line"><strong>License:</strong> ${escapeHtml(item.license)}</div>
        <div class="meta-line"><strong>Best for:</strong> ${escapeHtml(item.bestFor)}</div>
        <div class="prompt-box"><strong>Test prompt:</strong> &ldquo;${escapeHtml(item.samplePrompt)}&rdquo;</div>
        <div class="card-actions">
          <a class="btn-link" href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">Official Source</a>
        </div>
      </article>
    `
    )
    .join("");
}

function bindEvents() {
  els.search.addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });
  els.category.addEventListener("change", (e) => {
    state.category = e.target.value;
    render();
  });
  els.format.addEventListener("change", (e) => {
    state.format = e.target.value;
    render();
  });
  els.size.addEventListener("change", (e) => {
    state.size = e.target.value;
    render();
  });
  els.reset.addEventListener("click", () => {
    state.search = "";
    state.category = "all";
    state.format = "all";
    state.size = "all";
    els.search.value = "";
    els.category.value = "all";
    els.format.value = "all";
    els.size.value = "all";
    render();
  });
}

async function init() {
  bindEvents();
  try {
    const res = await fetch("datasets.json");
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    state.datasets = await res.json();
    render();
  } catch (err) {
    els.count.textContent = "Could not load datasets.json";
    els.grid.innerHTML = `
      <div class="empty-state">
        <p>Unable to load <code>datasets.json</code>. If you opened <code>index.html</code> directly via <code>file://</code>, run a local server instead: <code>python3 -m http.server 8080</code> inside <code>site/</code>.</p>
      </div>
    `;
  }
}

init();

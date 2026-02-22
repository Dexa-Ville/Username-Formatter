const nameInput = document.getElementById("nameInput");
const sep = document.getElementById("sep");
const allowNumbers = document.getElementById("allowNumbers");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");
const statusEl = document.getElementById("status");

function formatUsername(text, separator, allowNums) {
  let formatted = text.trim().toLowerCase();

  // Remove special characters
  formatted = allowNums
    ? formatted.replace(/[^a-z0-9\s]/g, "")
    : formatted.replace(/[^a-z\s]/g, "");

  // Replace spaces with separator
  formatted = formatted.replace(/\s+/g, separator);

  return formatted;
}

function update() {
  const raw = nameInput.value;
  const username = formatUsername(raw, sep.value, allowNumbers.checked);

  output.textContent = username || "—";
  copyBtn.disabled = !username;
  statusEl.textContent = "";
}

nameInput.addEventListener("input", update);
sep.addEventListener("change", update);
allowNumbers.addEventListener("change", update);

copyBtn.addEventListener("click", async () => {
  const value = output.textContent;
  if (!value || value === "—") return;

  try {
    await navigator.clipboard.writeText(value);
    statusEl.textContent = "Copied ✅";
  } catch {
    statusEl.textContent = "Copy failed. Copy manually.";
  }
});

// initial render

update();

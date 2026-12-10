const t = (name, substitutions) => chrome.i18n.getMessage(name, substitutions);
const elements = {
  statusIcon: document.getElementById("status-icon"),
  hostname: document.getElementById("hostname"),
  status: document.getElementById("status"),
  title: document.getElementById("status-title"),
  text: document.getElementById("status-text"),
  warning: document.getElementById("warning"),
  checksSection: document.getElementById("checks-section"),
  checks: document.getElementById("checks"),
  evidenceSection: document.getElementById("evidence-section"),
  evidence: document.getElementById("evidence"),
  updated: document.getElementById("updated")
};

function localizeStaticText() {
  document.documentElement.lang = chrome.i18n.getUILanguage().replace("_", "-");
  document.title = t("extensionName");
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = t(element.dataset.i18n);
  }
}

function renderChecks(checks = {}) {
  const checkLabels = {
    headers: t("checkHeaders"),
    connection: t("checkConnection"),
    dns: t("checkDns"),
    certificate: t("checkCertificate")
  };
  const checkStatuses = {
    pending: t("statusPending"),
    detected: "Cloudflare",
    "not-detected": t("statusNotDetected"),
    unavailable: t("statusUnavailable"),
    unsupported: t("statusUnsupported"),
    "not-applicable": t("statusNotApplicable")
  };
  elements.checks.replaceChildren();
  elements.checksSection.hidden = Object.keys(checks).length === 0;

  for (const [name, check] of Object.entries(checks)) {
    const container = document.createElement("div");
    container.className = "check";
    const heading = document.createElement("div");
    heading.className = "check-heading";
    const label = document.createElement("strong");
    label.textContent = checkLabels[name] || name;
    const status = document.createElement("span");
    status.className = `check-status ${check.status}`;
    status.textContent = checkStatuses[check.status] || check.status;
    const value = document.createElement("p");
    value.textContent = check.value || "";
    heading.append(label, status);
    container.append(heading, value);
    elements.checks.append(container);
  }
}

function render(state) {
  const current = state || { status: "unavailable" };
  const detected = current.status === "detected";
  const notDetected = current.status === "not-detected";
  elements.status.className = `status ${current.status}`;
  elements.statusIcon.src = detected
    ? "icons/insecure48.png"
    : notDetected
      ? "icons/secure48.png"
      : "icons/icon48.png";
  elements.hostname.textContent = current.hostname || current.url || t("currentTab");
  elements.warning.hidden = !detected;
  elements.evidenceSection.hidden = !(current.evidence || []).length;
  elements.evidence.replaceChildren();

  const messages = {
    loading: [t("checking"), t("waitingResults")],
    detected: [t("insecureStatus"), t("insecureStatusDetail")],
    "not-detected": [t("noCloudflareStatus"), t("noCloudflareStatusDetail")],
    unavailable: [t("noDataStatus"), t("noDataStatusDetail")]
  };
  const [title, text] = messages[current.status] || messages.unavailable;
  elements.title.textContent = title;
  elements.text.textContent = current.error ? `${text} (${current.error})` : text;

  renderChecks(current.checks);

  for (const item of current.evidence || []) {
    const li = document.createElement("li");
    li.textContent = `${item.name}: ${item.value}`;
    elements.evidence.append(li);
  }

  const locale = chrome.i18n.getUILanguage().replace("_", "-");
  elements.updated.textContent = current.updatedAt
    ? t("updated", [new Date(current.updatedAt).toLocaleString(locale)])
    : "";
}

localizeStaticText();

chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
  const tab = tabs[0];
  if (!tab || tab.id === undefined) {
    render();
    return;
  }

  currentTabId = tab.id;
  chrome.storage.local.get(`tab-${tab.id}`, result => {
    render(result[`tab-${tab.id}`]);
  });
});

let currentTabId;

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || currentTabId === undefined) return;
  const change = changes[`tab-${currentTabId}`];
  if (change) render(change.newValue);
});

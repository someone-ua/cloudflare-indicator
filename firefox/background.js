if (typeof self !== "undefined" && typeof self.importScripts === "function") {
  self.importScripts("detection.js");
}

const activeRequests = new Map();
const responseEvent = CloudflareDetection.certificateSupported
  ? chrome.webRequest.onHeadersReceived
  : chrome.webRequest.onResponseStarted;
let eventCertificateSupported = CloudflareDetection.eventCertificateSupported;
let securityInfoRegistrationError = "";
const headersReceivedOptions = ["responseHeaders"];
const i18nMessage = (name, substitutions) => chrome.i18n.getMessage(name, substitutions);
if (CloudflareDetection.certificateSupported) headersReceivedOptions.push("blocking");

function storageKey(tabId) {
  return `tab-${tabId}`;
}

function updateAction(tabId, state) {
  const detected = state.status === "detected";
  const notDetected = state.status === "not-detected";
  const iconSet = detected ? "insecure" : notDetected ? "secure" : "icon";
  chrome.action.setIcon({
    tabId,
    path: {
      16: `icons/${iconSet}16.png`,
      32: `icons/${iconSet}32.png`,
      48: `icons/${iconSet}48.png`,
      128: `icons/${iconSet}128.png`
    }
  });
  chrome.action.setBadgeBackgroundColor({ tabId, color: detected ? "#b91c1c" : "#15803d" });
  chrome.action.setBadgeText({ tabId, text: detected ? "!" : notDetected ? "✓" : "" });
  chrome.action.setTitle({
    tabId,
    title: detected
      ? i18nMessage("actionInsecureTitle")
      : notDetected
        ? i18nMessage("actionNoCloudflareTitle")
        : i18nMessage("extensionName")
  });
}

function saveState(tabId, state) {
  state.updatedAt = Date.now();
  updateAction(tabId, state);
  chrome.storage.local.set({ [storageKey(tabId)]: state });
}

function updateRequest(tabId, requestId, version, update) {
  const active = activeRequests.get(tabId);
  if (!active || active.requestId !== requestId || active.version !== version) return null;

  update(active.state);
  const state = active.state;
  state.status = state.evidence.length ? "detected" : state.pending ? "loading" : "not-detected";
  saveState(tabId, state);
  return state;
}

function finishCheck(context, checkName, result) {
  updateRequest(context.tabId, context.requestId, context.version, current => {
    current.pending = Math.max(0, current.pending - 1);
    current.checks[checkName] = result;
    current.evidence.push(...(result.evidence || []));
  });
}

function runAdditionalChecks(context) {
  CloudflareDetection.inspectDns(context.hostname).then(result => {
    finishCheck(context, "dns", result);
  }).catch(error => {
    finishCheck(context, "dns", {
      status: "unavailable",
      value: error.message,
      provider: "Google DNS-over-HTTPS"
    });
  });

  if (!context.certificatePending) return;

  CloudflareDetection.inspectCertificate(context.requestId)
    .then(result => finishCheck(context, "certificate", result))
    .catch(error => finishCheck(context, "certificate", {
      status: "unavailable",
      value: error.message
    }));
}

chrome.webRequest.onBeforeRequest.addListener(details => {
  if (details.frameId !== 0) return;

  let hostname = details.url;
  try {
    hostname = new URL(details.url).hostname;
  } catch (_) {}

  const state = {
    status: "loading",
    url: details.url,
    hostname,
    evidence: [],
    checks: {},
    pending: 0,
    updatedAt: Date.now()
  };
  activeRequests.set(details.tabId, { requestId: details.requestId, version: 0, state });
  saveState(details.tabId, state);
}, { urls: ["http://*/*", "https://*/*"], types: ["main_frame"] });

function processHeadersReceived(details) {
  if (details.frameId !== 0) return;
  const previous = activeRequests.get(details.tabId);
  if (previous && previous.requestId !== details.requestId) return;

  let hostname = details.url;
  let isHttps = false;
  try {
    const url = new URL(details.url);
    hostname = url.hostname.replace(/^\[|\]$/g, "");
    isHttps = url.protocol === "https:";
  } catch (_) {}

  const version = (previous?.version || 0) + 1;
  const headerEvidence = CloudflareDetection.getHeaderEvidence(details.responseHeaders);
  const connectionEvidence = details.ip && CloudflareDetection.isCloudflareIp(details.ip)
    ? [{ name: i18nMessage("connectionEvidence"), value: details.ip }]
    : [];
  let certificateResult = null;
  if (isHttps && details.securityInfo) {
    try {
      certificateResult = CloudflareDetection.parseCertificate(details.securityInfo);
    } catch (error) {
      certificateResult = { status: "unavailable", value: error.message };
    }
  }

  const certificatePending = isHttps && !certificateResult && CloudflareDetection.certificateSupported;
  let certificateCheck;
  if (!isHttps) {
    certificateCheck = { status: "not-applicable", value: i18nMessage("tlsNotUsed") };
  } else if (certificateResult) {
    certificateCheck = certificateResult;
  } else if (certificatePending) {
    certificateCheck = { status: "pending", value: i18nMessage("certificatePending") };
  } else if (eventCertificateSupported) {
    certificateCheck = { status: "unavailable", value: i18nMessage("securityInfoMissing") };
  } else {
    certificateCheck = {
      status: "unsupported",
      value: securityInfoRegistrationError
        ? i18nMessage("securityInfoRejected", [securityInfoRegistrationError])
        : i18nMessage("chromium144Required")
    };
  }

  const state = {
    status: "loading",
    url: details.url,
    hostname,
    evidence: [...headerEvidence, ...connectionEvidence, ...(certificateResult?.evidence || [])],
    checks: {
      headers: {
        status: headerEvidence.length ? "detected" : "not-detected",
        value: headerEvidence.length ? i18nMessage("headersFound") : i18nMessage("headersNotFound")
      },
      connection: {
        status: details.ip ? (connectionEvidence.length ? "detected" : "not-detected") : "unavailable",
        value: details.ip || i18nMessage("ipUnavailable")
      },
      dns: { status: "pending", value: i18nMessage("dnsPending") },
      certificate: certificateCheck
    },
    pending: 1 + Number(certificatePending),
    updatedAt: Date.now()
  };
  state.status = state.evidence.length ? "detected" : "loading";

  activeRequests.set(details.tabId, { requestId: details.requestId, version, state });
  saveState(details.tabId, state);

  const context = { tabId: details.tabId, requestId: details.requestId, version, hostname, certificatePending };
  runAdditionalChecks(context);
}

function handleHeadersReceived(details) {
  try {
    processHeadersReceived(details);
  } catch (error) {
    const active = activeRequests.get(details.tabId);
    if (!active) return;
    active.version += 1;
    active.state.status = "unavailable";
    active.state.error = i18nMessage("responseProcessingError", [error.message]);
    active.state.pending = 0;
    saveState(details.tabId, active.state);
  }
}

function registerHeadersReceived(options) {
  const filter = { urls: ["http://*/*", "https://*/*"], types: ["main_frame"] };
  try {
    responseEvent.addListener(handleHeadersReceived, filter, options);
  } catch (error) {
    if (!options.includes("securityInfo")) throw error;
    eventCertificateSupported = false;
    securityInfoRegistrationError = error.message;
    responseEvent.addListener(handleHeadersReceived, filter, ["responseHeaders"]);
  }
}

registerHeadersReceived(headersReceivedOptions);

chrome.webRequest.onErrorOccurred.addListener(details => {
  if (details.frameId !== 0) return;
  const active = activeRequests.get(details.tabId);
  if (!active || active.requestId !== details.requestId) return;

  active.version += 1;
  active.state.status = "unavailable";
  active.state.error = details.error;
  active.state.pending = 0;
  saveState(details.tabId, active.state);
}, { urls: ["http://*/*", "https://*/*"], types: ["main_frame"] });

chrome.tabs.onRemoved.addListener(tabId => {
  activeRequests.delete(tabId);
  chrome.storage.local.remove(storageKey(tabId));
});

function clearStoredStates() {
  chrome.storage.local.clear();
}

chrome.runtime.onInstalled.addListener(clearStoredStates);
chrome.runtime.onStartup.addListener(clearStoredStates);

const CloudflareDetection = (() => {
  const detectedHeaders = new Set([
    "cf-ray",
    "cf-cache-status",
    "cf-request-id",
    "cf-apo-via",
    "cf-edge-cache"
  ]);
  const nativeBrowser = typeof browser !== "undefined" ? browser : null;
  const certificateSupported = Boolean(nativeBrowser?.webRequest?.getSecurityInfo);
  const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const chromiumMajor = Number(userAgent.match(/(?:Chrome|Chromium)\/(\d+)/)?.[1] || 0);
  const eventCertificateSupported = !certificateSupported && chromiumMajor >= 144;
  const t = (name, substitutions) => chrome.i18n.getMessage(name, substitutions);

  function parseAddress(value) {
    let address = value.trim().toLowerCase().replace(/^\[|\]$/g, "").split("%")[0];
    let bits = 0;
    let parts = [];

    if (/^(\d{1,3}\.){3}\d{1,3}$/.test(address)) {
      const octets = address.split(".").map(Number);
      if (octets.some(part => part > 255)) return null;
      return { bits: 32, value: octets.reduce((result, part) => (result << 8n) | BigInt(part), 0n) };
    }

    if (address.includes(".")) {
      const position = address.lastIndexOf(":");
      const ipv4 = parseAddress(address.slice(position + 1));
      if (position < 0 || !ipv4 || ipv4.bits !== 32) return null;
      const first = Number((ipv4.value >> 16n) & 0xffffn).toString(16);
      const second = Number(ipv4.value & 0xffffn).toString(16);
      address = `${address.slice(0, position)}:${first}:${second}`;
    }

    const halves = address.split("::");
    if (halves.length > 2) return null;
    const left = halves[0] ? halves[0].split(":") : [];
    const right = halves[1] ? halves[1].split(":") : [];
    if (left.concat(right).some(part => !/^[\da-f]{1,4}$/.test(part))) return null;

    if (halves.length === 1) {
      if (left.length !== 8) return null;
      parts = left;
    } else {
      const missing = 8 - left.length - right.length;
      if (missing < 1) return null;
      parts = left.concat(Array(missing).fill("0"), right);
    }

    bits = 128;
    const result = parts.reduce((value, part) => (value << 16n) | BigInt(`0x${part}`), 0n);
    return { bits, value: result };
  }

  const ranges = [
    "173.245.48.0/20",
    "103.21.244.0/22",
    "103.22.200.0/22",
    "103.31.4.0/22",
    "141.101.64.0/18",
    "108.162.192.0/18",
    "190.93.240.0/20",
    "188.114.96.0/20",
    "197.234.240.0/22",
    "198.41.128.0/17",
    "162.158.0.0/15",
    "104.16.0.0/13",
    "104.24.0.0/14",
    "172.64.0.0/13",
    "131.0.72.0/22",
    "2400:cb00::/32",
    "2606:4700::/32",
    "2803:f800::/32",
    "2405:b500::/32",
    "2405:8100::/32",
    "2a06:98c0::/29",
    "2c0f:f248::/32"
  ].map(cidr => {
    const [address, prefix] = cidr.split("/");
    return { ...parseAddress(address), prefix: BigInt(prefix) };
  });

  function isCloudflareIp(address) {
    const parsed = parseAddress(address || "");
    if (!parsed) return false;

    return ranges.some(range => {
      if (range.bits !== parsed.bits) return false;
      const remaining = BigInt(range.bits) - range.prefix;
      return (range.value >> remaining) === (parsed.value >> remaining);
    });
  }

  function getHeaderEvidence(headers = []) {
    const evidence = [];

    for (const header of headers) {
      const name = header.name.toLowerCase();
      const value = header.value || "";
      const isCloudflareServer = name === "server" && /(^|[\s/])cloudflare([\s/]|$)/i.test(value.trim());
      const isCloudflareLoop = name === "cdn-loop" && /cloudflare/i.test(value);

      if (isCloudflareServer || isCloudflareLoop || detectedHeaders.has(name)) {
        evidence.push({ name: `HTTP ${header.name}`, value: value.slice(0, 240) });
      }
    }

    return evidence;
  }

  async function dohQuery(name, type) {
    const url = `https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/dns-json" },
        cache: "no-store",
        signal: controller.signal
      });
      if (!response.ok) throw new Error(t("dnsHttpError", [String(response.status)]));
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  function recordsOfType(response, type) {
    return (response.Answer || []).filter(record => record.type === type).map(record => record.data);
  }

  async function findNameServers(hostname) {
    const labels = hostname.replace(/\.$/, "").split(".");

    while (labels.length >= 2) {
      const zone = labels.join(".");
      const response = await dohQuery(zone, "NS");
      const records = recordsOfType(response, 2);
      if (records.length) return { zone, records };
      labels.shift();
    }

    return { zone: "", records: [] };
  }

  async function inspectDns(hostname) {
    const [ipv4Response, ipv6Response, nameServers] = await Promise.all([
      dohQuery(hostname, "A"),
      dohQuery(hostname, "AAAA"),
      findNameServers(hostname)
    ]);
    const addresses = [...recordsOfType(ipv4Response, 1), ...recordsOfType(ipv6Response, 28)];
    const cloudflareAddresses = addresses.filter(isCloudflareIp);
    const cloudflareNameServers = nameServers.records.filter(record => /(^|\.)([a-z0-9-]+\.)*cloudflare\.com\.?$/i.test(record));
    const evidence = cloudflareAddresses.map(address => ({ name: "DNS A/AAAA", value: address }));
    evidence.push(...cloudflareNameServers.map(record => ({ name: `DNS NS ${nameServers.zone}`, value: record })));

    const details = [];
    if (addresses.length) details.push(`A/AAAA: ${addresses.join(", ")}`);
    if (nameServers.records.length) details.push(`NS ${nameServers.zone}: ${nameServers.records.join(", ")}`);

    return {
      status: evidence.length ? "detected" : "not-detected",
      evidence,
      value: details.join(" | ").slice(0, 1000) || t("dnsRecordsMissing"),
      provider: "Google DNS-over-HTTPS"
    };
  }

  function parseCertificate(securityInfo) {
    if (!securityInfo) throw new Error(t("tlsInfoMissing"));
    const chain = securityInfo.certificates || [];
    if (!chain.length) throw new Error(t("certificateChainMissing"));

    const evidence = [];
    for (const certificate of chain) {
      for (const field of ["subject", "issuer"]) {
        const value = certificate[field] || "";
        if (/cloudflare/i.test(value)) {
          evidence.push({ name: t(field === "subject" ? "tlsSubject" : "tlsIssuer"), value: value.slice(0, 500) });
        }
      }
    }

    return {
      status: evidence.length ? "detected" : "not-detected",
      evidence,
      value: t("certificateDetails", [chain[0].subject || "—", chain[0].issuer || "—"]).slice(0, 1200)
    };
  }

  async function inspectCertificate(requestId) {
    const securityInfo = await nativeBrowser.webRequest.getSecurityInfo(requestId, { certificateChain: true });
    return parseCertificate(securityInfo);
  }

  return {
    certificateSupported,
    eventCertificateSupported,
    getHeaderEvidence,
    inspectCertificate,
    inspectDns,
    isCloudflareIp,
    parseCertificate
  };
})();

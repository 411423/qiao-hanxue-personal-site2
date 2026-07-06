(function () {
  const page = document.body.dataset.page || "unknown";
  const key = "qiao-site-pageviews";
  const current = JSON.parse(localStorage.getItem(key) || "{}");
  current[page] = (current[page] || 0) + 1;
  localStorage.setItem(key, JSON.stringify(current));

  const endpoint = window.SITE_ANALYTICS_ENDPOINT;
  if (!endpoint) return;

  const payload = JSON.stringify({
    page,
    path: location.pathname,
    title: document.title,
    referrer: document.referrer || "",
    timestamp: new Date().toISOString()
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon(endpoint, new Blob([payload], { type: "application/json" }));
  } else {
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true
    }).catch(function () {});
  }
})();

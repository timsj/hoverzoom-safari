// Inline so it runs before the page's scripts; duckduckgo's CSP allows 'unsafe-inline'
if (!window.__hzDuckDuckGoInjected) {
  window.__hzDuckDuckGoInjected = true;

  // Page world: hook fetch so the image search results reach the plugin via sessionStorage
  const hook = function () {
    if (window.__hzDuckDuckGoHooked) return;
    window.__hzDuckDuckGoHooked = true;

    const origFetch = window.fetch;
    window.fetch = async (...args) => {
      const response = await origFetch(...args);
      response
        .clone()
        .json()
        .then((body) => {
          const bodyStr = JSON.stringify(body);
          if (bodyStr.indexOf("results") != -1) {
            let HZduckduckgoFetch;
            try {
              HZduckduckgoFetch = JSON.parse(
                sessionStorage.getItem("HZduckduckgoFetch") || "[]",
              );
            } catch (e) {
              HZduckduckgoFetch = [];
            }
            HZduckduckgoFetch.push(body);
            try {
              sessionStorage.setItem(
                "HZduckduckgoFetch",
                JSON.stringify(HZduckduckgoFetch),
              );
            } catch (e) {
              // storage full: keep only the latest results
              sessionStorage.setItem(
                "HZduckduckgoFetch",
                JSON.stringify([body]),
              );
            }
          }
        })
        .catch(() => {});
      return response;
    };
  };

  const script = document.createElement("script");
  script.textContent = "(" + hook.toString() + ")();";
  (document.head || document.documentElement).appendChild(script);
  script.remove();
}

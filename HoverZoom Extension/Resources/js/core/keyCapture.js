// Runs at document_start, so that HoverZoom gets keys before the page does.
// hoverzoom.js loads later and sets hzKeyListener.
var hzKeyListener = null;
window.addEventListener("keydown", (event) => hzKeyListener?.(event), true);
window.addEventListener("keyup", (event) => hzKeyListener?.(event), true);

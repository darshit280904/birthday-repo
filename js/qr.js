/**
 * qr.js — QR code page logic
 * Generates a styled QR code pointing to surprise.html
 */

(function () {
  /* ---- CONFIG ---- */
  // Override SURPRISE_URL with your deployed URL after hosting, e.g.:
  // const SURPRISE_URL = "https://your-site.netlify.app/surprise.html";
  const SURPRISE_URL =
    window.SURPRISE_URL_OVERRIDE ||
    (window.location.origin + window.location.pathname.replace("index.html", "") + "surprise.html");

  /* ---- Generate QR with qr-code-styling ---- */
  const qrCode = new QRCodeStyling({
    width: 200,
    height: 200,
    type: "canvas",
    data: SURPRISE_URL,
    image: "data:image/svg+xml;utf8," + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23D9A38F">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
                 C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
                 c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    `),
    dotsOptions: {
      color: "#D9A38F",
      type: "rounded",
    },
    cornersSquareOptions: {
      color: "#FFC9B0",
      type: "extra-rounded",
    },
    cornersDotOptions: {
      color: "#F7C6C7",
      type: "dot",
    },
    backgroundOptions: {
      color: "rgba(255,255,255,0.0)",
    },
    imageOptions: {
      crossOrigin: "anonymous",
      margin: 6,
      imageSize: 0.32,
    },
  });

  qrCode.append(document.getElementById("qr-code-container"));

  /* ---- Glow effect on canvas after render ---- */
  setTimeout(() => {
    const canvas = document.querySelector("#qr-code-container canvas");
    if (canvas) {
      canvas.style.borderRadius = "16px";
      canvas.style.boxShadow = "0 0 40px rgba(217,163,143,0.4)";
      canvas.style.background = "rgba(255,255,255,0.9)";
    }
  }, 300);
})();

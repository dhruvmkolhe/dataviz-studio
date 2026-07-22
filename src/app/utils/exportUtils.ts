export function exportSVG(element: HTMLElement | null, chartType: string): void {
  if (!element) return;
  const svg = element.querySelector("svg");
  if (!svg) return;

  const serializer = new XMLSerializer();
  let svgStr = serializer.serializeToString(svg);

  // Add standard XML header and namespaces if missing
  if (!svgStr.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
    svgStr = svgStr.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");
  downloadLink.href = url;
  downloadLink.download = `dataviz-${chartType}-${Date.now()}.svg`;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
  URL.revokeObjectURL(url);
}

export function exportPNG(element: HTMLElement | null, chartType: string): void {
  if (!element) return;
  const svg = element.querySelector("svg");
  if (!svg) return;

  const serializer = new XMLSerializer();
  let svgStr = serializer.serializeToString(svg);
  if (!svgStr.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
    svgStr = svgStr.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const bbox = svg.getBoundingClientRect();
    const width = bbox.width || 800;
    const height = bbox.height || 500;

    const canvas = document.createElement("canvas");
    const scale = 2; // High-DPI scale
    canvas.width = width * scale;
    canvas.height = height * scale;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Draw dark background for crisp aesthetics
    ctx.fillStyle = "#0d0f1c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, width, height);

    canvas.toBlob((pngBlob) => {
      if (!pngBlob) return;
      const pngUrl = URL.createObjectURL(pngBlob);
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = `dataviz-${chartType}-${Date.now()}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(pngUrl);
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  img.src = url;
}

function samplePdf() {
  const lines = [
    "DYNEX sample Final Random Inspection",
    "Buyer: Northline Outdoor (sample)",
    "Order: DYN-24018",
    "Item: LG-AXLE-14 axle bracket",
    "Quantity inspected: 80 of 500",
    "Result: Pass",
    "Note 1: powder coat thin on 2 edges, rework closed",
    "Note 2: carton mark missing on 1 box, relabeled",
    "NCR: none open. Supplier score: 92",
    "This PDF is a sales sample, not a live customer report.",
  ];
  const stream = lines
    .map((line, index) => `BT /F1 12 Tf 48 ${740 - index * 18} Td (${line.replace(/[()\\]/g, "")}) Tj ET`)
    .join("\n");
  const objects = [
    "1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj",
    "2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj",
    "3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj",
    `4 0 obj<</Length ${stream.length}>>stream\n${stream}\nendstream\nendobj`,
    "5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj",
  ];
  let body = "%PDF-1.4\n";
  const offsets = [0];
  for (const object of objects) {
    offsets.push(body.length);
    body += `${object}\n`;
  }
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n`;
  body += "0000000000 65535 f \n";
  for (let index = 1; index < offsets.length; index += 1) {
    body += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
  return body;
}

export function GET() {
  return new Response(samplePdf(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=dynex-sample-fri-DYN-24018.pdf",
    },
  });
}

const fs = require("fs");
const path = require("path");
const PizZip = require("pizzip");
const Docxtemplater = require("docxtemplater");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).send("Método não permitido");
    return;
  }
  try {
    const buffer = fs.readFileSync(path.join(process.cwd(), "modelo.docx"), "binary");
    const zip = new PizZip(buffer);
    const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
    doc.render(req.body);
    const out = doc.getZip().generate({ type: "nodebuffer" });
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    res.setHeader("Content-Disposition", "attachment; filename=documento.docx");
    res.send(out);
  } catch (e) {
    console.error("Erro gerar docx:", e);
    res.status(500).send("Erro ao gerar documento");
  }
};

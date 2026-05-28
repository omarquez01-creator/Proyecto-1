const fs = require('fs');

const filePath = "c:\\Users\\OMAR2\\OneDrive\\Desktop\\Proyecto 1\\app.js";
let content = fs.readFileSync(filePath, 'utf8');

const replacements = {
    "F001": ["Teraohm", "Megger Fluke"],
    "F019": ["Teraohm", "Megger Fluke"],
    "F020": ["Teraohm", "Megger Fluke"],
    "F002": ["Doble M4000", "Omicron CPC 100"],
    "F003": ["Doble M4000", "Omicron CPC 100"],
    "F004": ["Omicron CPC 100"],
    "F005": ["TTR", "Omicron CPC 100 (+ CP SB1)"],
    "F016": ["Megger Fluke", "Doble M4000"],
    "F017": ["Omicron CT Analyzer"],
    "F018-A": ["Omicron CT Analyzer"],
    "F018": ["Omicron CT Analyzer"],
    "F011": ["Omicron CPC 100 (+ CP CB2)", "Vanguard CT-6500"],
    "F026": ["Teraohm", "Megger Fluke"],
    "F028": ["Teraohm", "Megger Fluke"],
    "F030": ["Teraohm", "Megger Fluke"],
    "F027": ["Megger de Tierra", "Telurómetro (Metrel / DET14C)"]
};

let parts = content.split("{ id: '");
let newParts = [parts[0]];

for (let i = 1; i < parts.length; i++) {
    let part = parts[i];
    let match = part.match(/^([^']+)/);
    if (match) {
        let formId = match[1];
        let opts = replacements[formId];
        if (opts) {
            let optionsStr = "[" + opts.map(opt => `'${opt}'`).join(", ") + "]";
            let newLine = `{ name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ${optionsStr} },`;
            part = part.replace(/\{\s*name:\s*'equipo_prueba'[^}]+\},/, newLine);
        }
    }
    newParts.push(part);
}

let finalContent = newParts.join("{ id: '");
fs.writeFileSync(filePath, finalContent, 'utf8');
console.log("Script completed successfully.");

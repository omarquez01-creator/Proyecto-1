import re

file_path = r"c:\Users\OMAR2\OneDrive\Desktop\Proyecto 1\app.js"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

replacements = {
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
}

parts = content.split("{ id: '")
new_parts = [parts[0]]

for part in parts[1:]:
    match = re.match(r"^([^']+)", part)
    if match:
        form_id = match.group(1)
        opts = replacements.get(form_id)
        if opts:
            options_str = "[" + ", ".join([f"'{opt}'" for opt in opts]) + "]"
            new_line = f"{{ name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: {options_str} }},"
            
            # Match the existing equipo_prueba line exactly, allowing flexible spacing/labels
            part = re.sub(
                r"\{\s*name:\s*'equipo_prueba'[^}]+\},",
                new_line,
                part,
                count=1
            )
    new_parts.append(part)

final_content = "{ id: '".join(new_parts)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(final_content)

print("Script completed.")

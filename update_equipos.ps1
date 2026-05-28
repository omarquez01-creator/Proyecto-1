$filePath = "c:\Users\OMAR2\OneDrive\Desktop\Proyecto 1\app.js"
$content = Get-Content -Path $filePath -Raw

$replacements = @{
    "F001" = "['Teraohm', 'Megger Fluke']"
    "F019" = "['Teraohm', 'Megger Fluke']"
    "F020" = "['Teraohm', 'Megger Fluke']"
    "F002" = "['Doble M4000', 'Omicron CPC 100']"
    "F003" = "['Doble M4000', 'Omicron CPC 100']"
    "F004" = "['Omicron CPC 100']"
    "F005" = "['TTR', 'Omicron CPC 100 (+ CP SB1)']"
    "F016" = "['Megger Fluke', 'Doble M4000']"
    "F017" = "['Omicron CT Analyzer']"
    "F018-A" = "['Omicron CT Analyzer']"
    "F018" = "['Omicron CT Analyzer']"
    "F011" = "['Omicron CPC 100 (+ CP CB2)', 'Vanguard CT-6500']"
    "F026" = "['Teraohm', 'Megger Fluke']"
    "F028" = "['Teraohm', 'Megger Fluke']"
    "F030" = "['Teraohm', 'Megger Fluke']"
    "F027" = "['Megger de Tierra', 'Telurómetro (Metrel / DET14C)']"
}

$parts = $content -split "\{ id: '"
$newParts = @()
$newParts += $parts[0]

for ($i = 1; $i -lt $parts.Length; $i++) {
    $part = $parts[$i]
    if ($part -match "^([^']+)") {
        $formId = $matches[1]
        if ($replacements.ContainsKey($formId)) {
            $opts = $replacements[$formId]
            $newLine = "{ name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: $opts },"
            $part = $part -replace "\{\s*name:\s*'equipo_prueba'[^}]+\},", $newLine
        }
    }
    $newParts += $part
}

$finalContent = $newParts -join "{ id: '"
Set-Content -Path $filePath -Value $finalContent -Encoding UTF8
Write-Output "Script completed successfully."

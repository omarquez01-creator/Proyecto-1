$filePath = "c:\Users\OMAR2\OneDrive\Desktop\Proyecto 1\app.js"
$content = Get-Content -Path $filePath -Raw

# Replace F001
$f001_old = "(?s)\{ type: 'header', label: '3\.1 RESISTENCIA DE AISLAMIENTO \(GΩ\)' \},.*?\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},"
$f001_new = @'
{ type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO (GΩ)' },
{ type: 'table', name: 'aislamiento', columns: [
    { name: 'punto_prueba', label: 'Puntos de Prueba / Voltaje Aplicado', type: 'label' },
    { name: 't_05', label: '0.5 min', type: 'number' },
    { name: 't_1', label: '1 min', type: 'number' },
    { name: 't_2', label: '2 min', type: 'number' },
    { name: 't_3', label: '3 min', type: 'number' },
    { name: 't_4', label: '4 min', type: 'number' },
    { name: 't_5', label: '5 min', type: 'number' },
    { name: 't_6', label: '6 min', type: 'number' }
], rows: [
    { id: 'at_bt_t', label: 'Alta Tensión - Baja Tensión + Tierra' },
    { id: 'bt_at_t', label: 'Baja Tensión - Alta Tensión + Tierra' },
    { id: 'at_bt_t_min', label: 'Alta Tensión + Baja Tensión - Tierra' }
] },
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
'@
$content = [regex]::Replace($content, $f001_old, $f001_new)

# Replace F002
$f002_old = "(?s)\{ type: 'header', label: '3\.1 MEDICIÓN DE COLLAR CALIENTE \(10 kV Nominal\)' \},.*?\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},"
$f002_new = @'
{ type: 'header', label: '3.1 MEDICIÓN DE COLLAR CALIENTE (10 kV Nominal)' },
{ type: 'table', name: 'collar_caliente', columns: [
    { name: 'circuito', label: 'Circuito Conectado', type: 'label' },
    { name: 'desc', label: 'Circuito Desc.', type: 'label' },
    { name: 'voltaje', label: 'Voltaje (kV)', type: 'label' },
    { name: 'corr', label: 'Corriente (mA)', type: 'number' },
    { name: 'pot', label: 'Potencia (W)', type: 'number' },
    { name: 'fp', label: 'FP Medido (%)', type: 'number' },
    { name: 'fact_corr', label: 'Fact. Corr.', type: 'number' },
    { name: 'fp_corr', label: 'FP Corregido (%)', type: 'number' },
    { name: 'cap', label: 'Capacitancia (pF)', type: 'number' }
], rows: [
    { id: 'j1s', label: 'J1 Superior', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'j1m', label: 'J1 Mitad', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'j1i', label: 'J1 Inferior', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'v1s', label: 'V1 Superior', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'v1m', label: 'V1 Mitad', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'v1i', label: 'V1 Inferior', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'w1s', label: 'W1 Superior', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'w1m', label: 'W1 Mitad', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'w1i', label: 'W1 Inferior', desc: 'TIERRA-RD', voltaje: '10' },
    { id: 'v1med', label: 'V1 Medio', desc: 'TIERRA-RD', voltaje: '10' }
] },
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
'@
$content = [regex]::Replace($content, $f002_old, $f002_new)

# Replace F003
$f003_old = "(?s)\{ type: 'header', label: '3\.1 MEDICIÓN DE FACTOR DE POTENCIA DE AISLAMIENTO' \},.*?\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},"
$f003_new = @'
{ type: 'header', label: '3.1 MEDICIÓN DE FACTOR DE POTENCIA DE AISLAMIENTO' },
{ type: 'table', name: 'fp_aislamiento', columns: [
    { name: 'circuito', label: 'Circuito Conectado', type: 'label' },
    { name: 'desc', label: 'Descripción Circuitos', type: 'label' },
    { name: 'corr', label: 'Corriente (mA)', type: 'number' },
    { name: 'pot', label: 'Potencia (W)', type: 'number' },
    { name: 'fp', label: 'FP Medido (%)', type: 'number' },
    { name: 'fact_corr', label: 'Fact. Corr.', type: 'number' },
    { name: 'fp_corr', label: 'FP Corregido (%)', type: 'number' },
    { name: 'cap', label: 'Capacitancia (pF)', type: 'number' }
], rows: [
    { id: 'ch', label: 'CH (Alta vs Tierra)', desc: 'Secundario en guarda', fact_corr: 1.00 },
    { id: 'chl', label: 'CHL (Alta vs Baja)', desc: 'Tierra en guarda', fact_corr: 1.00 },
    { id: 'cl', label: 'CL (Baja vs Tierra)', desc: 'Primario en guarda', fact_corr: 1.00 }
] },
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
'@
$content = [regex]::Replace($content, $f003_old, $f003_new)

# Replace F004
$f004_old = "(?s)\{ type: 'header', label: '3\. ARROLLADOS DE ALTA TENSIÓN' \},.*?\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},"
$f004_new = @'
{ type: 'header', label: '3.1 ARROLLADOS DE ALTA TENSIÓN' },
{ type: 'table', name: 'arrollados', columns: [
    { name: 'pos_tap', label: 'Posición TAP', type: 'label' },
    { name: 'f_h1h2', label: 'Fase H1-H2 (Ω)', type: 'number' },
    { name: 'f_h2h3', label: 'Fase H2-H3 (Ω)', type: 'number' },
    { name: 'f_h3h1', label: 'Fase H3-H1 (Ω)', type: 'number' },
    { name: 'desv', label: 'Desviación Máx. (%)', type: 'number' }
], rows: [
    { id: 'tap1', label: 'TAP 1' },
    { id: 'tap2', label: 'TAP 2' },
    { id: 'tap3', label: 'TAP 3' },
    { id: 'tap4', label: 'TAP 4' },
    { id: 'tap5', label: 'TAP 5' }
] },
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
'@
$content = [regex]::Replace($content, $f004_old, $f004_new)

# Replace F005
$f005_old = "(?s)\{ type: 'header', label: '3\. RELACIÓN DE TRANSFORMACIÓN DEL GRUPO VECTORIAL' \},.*?\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},"
$f005_new = @'
{ type: 'header', label: '3.1 RELACIÓN DE TRANSFORMACIÓN DEL GRUPO VECTORIAL' },
{ type: 'table', name: 'relacion', columns: [
    { name: 'tap', label: 'TAP', type: 'label' },
    { name: 'vp', label: 'Tensión Primaria (V)', type: 'number' },
    { name: 'vs', label: 'Tensión Secundaria (V)', type: 'number' },
    { name: 'rel_teor', label: 'Relación Teórica', type: 'number' },
    { name: 'med_h1h2', label: 'Medido H1-H2', type: 'number' },
    { name: 'err_1', label: 'Error 1 (%)', type: 'number' },
    { name: 'med_h2h3', label: 'Medido H2-H3', type: 'number' },
    { name: 'err_2', label: 'Error 2 (%)', type: 'number' },
    { name: 'med_h3h1', label: 'Medido H3-H1', type: 'number' },
    { name: 'err_3', label: 'Error 3 (%)', type: 'number' }
], rows: [
    { id: 'tap1', label: '1' },
    { id: 'tap2', label: '2' },
    { id: 'tap3', label: '3' },
    { id: 'tap4', label: '4' },
    { id: 'tap5', label: '5' }
] },
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
'@
$content = [regex]::Replace($content, $f005_old, $f005_new)

Set-Content -Path $filePath -Value $content -Encoding UTF8
Write-Output "F001 to F005 updated to tables."

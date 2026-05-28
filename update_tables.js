const fs = require('fs');

let content = fs.readFileSync('app.js', 'utf8');

// Replace F001
content = content.replace(
    /\{ type: 'header', label: '3\.1 RESISTENCIA DE AISLAMIENTO \(GΩ\)' \},[\s\S]*?(?=\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},)/g,
`{ type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO (GΩ)' },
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
            { id: 'at_bt_t', punto_prueba: 'Alta Tensión - Baja Tensión + Tierra' },
            { id: 'bt_at_t', punto_prueba: 'Baja Tensión - Alta Tensión + Tierra' },
            { id: 'at_bt_t_min', punto_prueba: 'Alta Tensión + Baja Tensión - Tierra' }
        ] },
        `
);

// Replace F002
content = content.replace(
    /\{ type: 'header', label: '3\.1 MEDICIÓN DE COLLAR CALIENTE \(10 kV Nominal\)' \},[\s\S]*?(?=\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},)/g,
`{ type: 'header', label: '3.1 MEDICIÓN DE COLLAR CALIENTE (10 kV Nominal)' },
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
            { id: 'j1s', circuito: 'J1 Superior', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'j1m', circuito: 'J1 Mitad', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'j1i', circuito: 'J1 Inferior', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'v1s', circuito: 'V1 Superior', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'v1m', circuito: 'V1 Mitad', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'v1i', circuito: 'V1 Inferior', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'w1s', circuito: 'W1 Superior', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'w1m', circuito: 'W1 Mitad', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'w1i', circuito: 'W1 Inferior', desc: 'TIERRA-RD', voltaje: '10' },
            { id: 'v1med', circuito: 'V1 Medio', desc: 'TIERRA-RD', voltaje: '10' }
        ] },
        `
);

// Replace F003
content = content.replace(
    /\{ type: 'header', label: '3\.1 MEDICIÓN DE FACTOR DE POTENCIA DE AISLAMIENTO' \},[\s\S]*?(?=\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},)/g,
`{ type: 'header', label: '3.1 MEDICIÓN DE FACTOR DE POTENCIA DE AISLAMIENTO' },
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
            { id: 'ch', circuito: 'CH (Alta vs Tierra)', desc: 'Secundario en guarda', fact_corr: '1.00' },
            { id: 'chl', circuito: 'CHL (Alta vs Baja)', desc: 'Tierra en guarda', fact_corr: '1.00' },
            { id: 'cl', circuito: 'CL (Baja vs Tierra)', desc: 'Primario en guarda', fact_corr: '1.00' }
        ] },
        `
);

// Replace F004
content = content.replace(
    /\{ type: 'header', label: '3\. ARROLLADOS DE ALTA TENSIÓN' \},[\s\S]*?(?=\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},)/g,
`{ type: 'header', label: '3.1 ARROLLADOS DE ALTA TENSIÓN' },
        { type: 'table', name: 'arrollados', columns: [
            { name: 'pos_tap', label: 'Posición TAP', type: 'label' },
            { name: 'f_h1h2', label: 'Fase H1-H2 (Ω)', type: 'number' },
            { name: 'f_h2h3', label: 'Fase H2-H3 (Ω)', type: 'number' },
            { name: 'f_h3h1', label: 'Fase H3-H1 (Ω)', type: 'number' },
            { name: 'desv', label: 'Desviación Máx. (%)', type: 'number' }
        ], rows: [
            { id: 'tap1', pos_tap: 'TAP 1' },
            { id: 'tap2', pos_tap: 'TAP 2' },
            { id: 'tap3', pos_tap: 'TAP 3' },
            { id: 'tap4', pos_tap: 'TAP 4' },
            { id: 'tap5', pos_tap: 'TAP 5' }
        ] },
        `
);

// Replace F005
content = content.replace(
    /\{ type: 'header', label: '3\. RELACIÓN DE TRANSFORMACIÓN DEL GRUPO VECTORIAL' \},[\s\S]*?(?=\{ type: 'header', label: '4\. OBSERVACIONES Y CONFORMIDAD' \},)/g,
`{ type: 'header', label: '3.1 RELACIÓN DE TRANSFORMACIÓN DEL GRUPO VECTORIAL' },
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
            { id: 'tap1', tap: '1' },
            { id: 'tap2', tap: '2' },
            { id: 'tap3', tap: '3' },
            { id: 'tap4', tap: '4' },
            { id: 'tap5', tap: '5' }
        ] },
        `
);

fs.writeFileSync('app.js', content, 'utf8');
console.log("Tables injected.");

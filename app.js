// Configuración de Plantillas de Mantenimiento Eléctrico
const templates = [
    { id: 'P047', name: '47 CM-RD-P047 REGISTRO MANTENIMIENTO A CELDAS Y CCM', icon: 'server', description: 'Registro de mantenimiento a celdas de distribución y centro de control de motores.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha', type: 'date' },
        { name: 'control', label: 'N° de Control', type: 'text' },
        { name: 'servicio', label: 'Nombre del Servicio', type: 'text' },
        { name: 'tag_equipo', label: 'TAG', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar', type: 'text' },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'identificacion_equipo', label: 'Identificación del Equipo', type: 'text' },
        { name: 'serial', label: 'Serial', type: 'text' },
        { name: 'ubicacion_equipo', label: 'Ubicación del Equipo', type: 'text' },
        { name: 'tension_nominal', label: 'Ten. Nom. (kV)', type: 'number' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'potencia', label: 'Potencia (kVA)', type: 'number' },
        { name: 'ano', label: 'Año', type: 'number' },
        
        { type: 'header', label: '2. ACTIVIDADES GENERALES PMD LADO IZQUIERDO' },
        { type: 'table', name: 'gavetas', columns: [
            { name: 'gaveta', label: 'Gaveta N°', type: 'label' },
            { name: 'limp_ext_si', label: 'Limp. Ext. (Sí)', type: 'checkbox' },
            { name: 'limp_ext_no', label: 'Limp. Ext. (No)', type: 'checkbox' },
            { name: 'limp_int_si', label: 'Limp. Int. (Sí)', type: 'checkbox' },
            { name: 'limp_int_no', label: 'Limp. Int. (No)', type: 'checkbox' },
            { name: 'diel_aisl_si', label: 'Diel. Aisladores (Sí)', type: 'checkbox' },
            { name: 'diel_aisl_no', label: 'Diel. Aisladores (No)', type: 'checkbox' },
            { name: 'diel_bar_si', label: 'Diel. Barras (Sí)', type: 'checkbox' },
            { name: 'diel_bar_no', label: 'Diel. Barras (No)', type: 'checkbox' },
            { name: 'secado_si', label: 'Secado N2 (Sí)', type: 'checkbox' },
            { name: 'secado_no', label: 'Secado N2 (No)', type: 'checkbox' },
            { name: 'ajuste_si', label: 'Ajuste Piezas (Sí)', type: 'checkbox' },
            { name: 'ajuste_no', label: 'Ajuste Piezas (No)', type: 'checkbox' },
            { name: 'torque_si', label: 'Torque Con. (Sí)', type: 'checkbox' },
            { name: 'torque_no', label: 'Torque Con. (No)', type: 'checkbox' },
            { name: 'aisl_r', label: 'Aisl. R (GΩ)', type: 'number' },
            { name: 'aisl_s', label: 'Aisl. S (GΩ)', type: 'number' },
            { name: 'aisl_t', label: 'Aisl. T (GΩ)', type: 'number' }
        ], rows: Array.from({length: 19}, (_, i) => ({ id: i+1, label: i+1 })) },

        { type: 'header', label: '3. EQUIPO DE PRUEBA Y CRITERIOS' },
        { name: 'equipo_serial', label: 'Megger MIT 1020/2 Serial', type: 'text' },
        { name: 'temperatura', label: 'T (°C)', type: 'number' },
        { type: 'info', label: 'Factor de Conversión por Temperatura (F.C.): Ver Tabla 100.14 de la NETA 2013, Pag. 218' },
        { type: 'info', label: 'Los resultados no están ajustados con el F.C.' },
        { type: 'info', label: 'Criterio de Aceptación: Neta MTS 2011, Tabla 100.1, pagina 208' },

        { type: 'header', label: '4. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por (Nombre)', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por (Nombre)', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Nombre)', type: 'text' },
        { name: 'conforme', label: 'Conforme', type: 'select', options: ['Sí', 'No'] },
        { name: 'fecha_firmas', label: 'Fecha de Firmas', type: 'date' },
        { name: 'empresa', label: 'Empresa', type: 'text' }
    ] },
    { id: 'F001', name: '1 CPP-RTP-F001 REGISTRO RESI. DE AISLAMIENTO TRAFO', icon: 'activity', description: 'Registro de resistencia de aislamiento en transformadores (DC).', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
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
    { id: 'at_bt_t', punto_prueba: 'Alta Tensión - Baja Tensión + Tierra' },
    { id: 'bt_at_t', punto_prueba: 'Baja Tensión - Alta Tensión + Tierra' },
    { id: 'at_bt_t_min', punto_prueba: 'Alta Tensión + Baja Tensión - Tierra' }
] },
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Teraohm', 'Megger Fluke'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F002', name: '2 CPP-RTP-F002 REGISTRO FACTOR DE POTENCIA BUSHING', icon: 'zap', description: 'Registro de factor de potencia en Bushings.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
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
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Doble M4000', 'Omicron CPC 100'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F003', name: '3 CPP-RTP-F003 REGISTRO FACTOR DE POTENCIA TRAFO', icon: 'zap', description: 'Factor de potencia del transformador.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3. MEDICIÓN DE FACTOR DE POTENCIA DE AISLAMIENTO' },
        { type: 'info', label: 'CH (Alta vs Tierra) - Secundario en guarda' },
        { name: 'ch_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'ch_pot', label: 'Potencia (W)', type: 'number' }, { name: 'ch_pfm', label: 'PF Medido (%)', type: 'number' }, { name: 'ch_fpc', label: 'FP Corregido (%)', type: 'number' }, { name: 'ch_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'info', label: 'CHL (Alta vs Baja) - Tierra en guarda' },
        { name: 'chl_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'chl_pot', label: 'Potencia (W)', type: 'number' }, { name: 'chl_pfm', label: 'PF Medido (%)', type: 'number' }, { name: 'chl_fpc', label: 'FP Corregido (%)', type: 'number' }, { name: 'chl_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'info', label: 'CL (Baja vs Tierra) - Primario en guarda' },
        { name: 'cl_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'cl_pot', label: 'Potencia (W)', type: 'number' }, { name: 'cl_pfm', label: 'PF Medido (%)', type: 'number' }, { name: 'cl_fpc', label: 'FP Corregido (%)', type: 'number' }, { name: 'cl_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Doble M4000', 'Omicron CPC 100'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F004', name: '4 CPP-RTP-F004 REGISTRO RESISTENCIA ARROLLADOS TRAFO', icon: 'activity', description: 'Resistencia de arrollados de transformador.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3.1 ARROLLADOS DE ALTA TENSIÓN' },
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
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Omicron CPC 100'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F005', name: '5 CPP-RTP-F005 REGISTRO RELACION TRANSFORMACION TRAFO', icon: 'repeat', description: 'Relación de transformación de transformador.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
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
    { id: 'tap1', tap: '1' },
    { id: 'tap2', tap: '2' },
    { id: 'tap3', tap: '3' },
    { id: 'tap4', tap: '4' },
    { id: 'tap5', tap: '5' }
] },
{ type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['TTR', 'Omicron CPC 100 (+ CP SB1)'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F007', name: '7 CPP-RTP-F007 REGISTRO ANALISIS FISICOQUIMICOS DE ACEITES. COVENIN', icon: 'flask-conical', description: 'Análisis fisicoquímicos de aceites.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3. PROTOCOLO DE ENSAYOS FISICOQUÍMICOS (S/ ASTM Y COVENIN)' },
        { type: 'info', label: '1. Contenido de Agua (Karl Fischer) [PPM] - Límite: 35 Max' },
        { name: 'fq_agua_medida', label: 'Medida', type: 'number' }, { name: 'fq_agua_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '2. Número Ácido / Acidez total [mgKOH/g] - Límite: 0.02 Max' },
        { name: 'fq_acidez_medida', label: 'Medida', type: 'number' }, { name: 'fq_acidez_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '3. Tensión Interfacial [din/cm] - Límite: 40 Min' },
        { name: 'fq_tension_medida', label: 'Medida', type: 'number' }, { name: 'fq_tension_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '4. Azufre Corrosivo [SI/NO] - Límite: NO' },
        { name: 'fq_azufre_medida', label: 'Medida', type: 'select', options: ['NO', 'SI'] }, { name: 'fq_azufre_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '5. Punto de Inflamación (Flash Point) [°C] - Límite: 145 Min' },
        { name: 'fq_flash_medida', label: 'Medida', type: 'number' }, { name: 'fq_flash_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '6. Densidad Relativa a 15°C [g/cm³] - Límite: 0.91 Max' },
        { name: 'fq_densidad_medida', label: 'Medida', type: 'number' }, { name: 'fq_densidad_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '7. Color (Escala ASTM) [Unidades] - Límite: 1.0 Max' },
        { name: 'fq_color_medida', label: 'Medida', type: 'number' }, { name: 'fq_color_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '8. Aspecto Visual [C/B] - Límite: Claro y Brillante' },
        { name: 'fq_aspecto_medida', label: 'Medida', type: 'text' }, { name: 'fq_aspecto_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: '9. Factor de Potencia del Aceite @ 25°C [%] - Límite: 0.05 Max' },
        { name: 'fq_fp_medida', label: 'Medida', type: 'number' }, { name: 'fq_fp_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F008', name: '8 CPP-RTP-F008 REGISTRO ANALISIS CROMATOGRAFICO DE ACEITES', icon: 'flask-round', description: 'Análisis cromatográfico de aceites.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3. PROTOCOLO CROMATOGRÁFICO DE GASES DISUELTOS' },
        { type: 'info', label: '1. H2 (Hidrógeno) - Límite Máx: 100 PPM' },
        { name: 'dga_h2_res', label: 'Resultado (PPM)', type: 'number' },
        { type: 'info', label: '2. CH4 (Metano) - Límite Máx: 120 PPM' },
        { name: 'dga_ch4_res', label: 'Resultado (PPM)', type: 'number' },
        { type: 'info', label: '3. C2H2 (Acetileno) - Límite Máx: 1 PPM' },
        { name: 'dga_c2h2_res', label: 'Resultado (PPM)', type: 'number' },
        { type: 'info', label: '4. C2H4 (Etileno) - Límite Máx: 50 PPM' },
        { name: 'dga_c2h4_res', label: 'Resultado (PPM)', type: 'number' },
        { type: 'info', label: '5. C2H6 (Etano) - Límite Máx: 65 PPM' },
        { name: 'dga_c2h6_res', label: 'Resultado (PPM)', type: 'number' },
        { type: 'info', label: '6. CO (Monóxido de Carbono) - Límite Máx: 350 PPM' },
        { name: 'dga_co_res', label: 'Resultado (PPM)', type: 'number' },
        { type: 'info', label: '7. CO2 (Dióxido de Carbono) - Límite Máx: 2500 PPM' },
        { name: 'dga_co2_res', label: 'Resultado (PPM)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F010', name: '10 CPP-RTP-F010 REGISTRO RIGIDEZ DIELECTRICA', icon: 'zap-off', description: 'Rigidez dieléctrica de aceites.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3. PROTOCOLO DE RIGIDEZ DIELÉCTRICA (CHISPOMETRO)' },
        { type: 'info', label: 'Muestra 1' },
        { name: 'm1_p1', label: 'Prueba 1 (kV)', type: 'number' }, { name: 'm1_p2', label: 'Prueba 2 (kV)', type: 'number' }, { name: 'm1_p3', label: 'Prueba 3 (kV)', type: 'number' },
        { type: 'info', label: 'Muestra 2' },
        { name: 'm2_p1', label: 'Prueba 1 (kV)', type: 'number' }, { name: 'm2_p2', label: 'Prueba 2 (kV)', type: 'number' }, { name: 'm2_p3', label: 'Prueba 3 (kV)', type: 'number' },
        { type: 'info', label: 'Muestra 3' },
        { name: 'm3_p1', label: 'Prueba 1 (kV)', type: 'number' }, { name: 'm3_p2', label: 'Prueba 2 (kV)', type: 'number' }, { name: 'm3_p3', label: 'Prueba 3 (kV)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Chispómetro Utilizado', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F011', name: '11 CPP-RIP-F011 REGISTRO INT. POTENCIA AISLAMIENTO-CONTACTO-TIEMPOS', icon: 'timer', description: 'Interruptores de potencia: Aislamiento, contacto y tiempos.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3. PROTOCOLO DE PRUEBAS MULTI-VARIABLE' },
        { type: 'info', label: '3.1 RESISTENCIA DE CONTACTO (µΩ) - Inyección de 100 Amp. DC' },
        { name: 'res_r', label: 'Fase R (U-V) Medida (µΩ)', type: 'number' },
        { name: 'res_s', label: 'Fase S (W-X) Medida (µΩ)', type: 'number' },
        { name: 'res_t', label: 'Fase T (Y-Z) Medida (µΩ)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Omicron CPC 100 (+ CP CB2)', 'Vanguard CT-6500'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F016', name: '16 CPP-RTC-F016 REGISTRO TRANSF DE CORRIENTE AISLAMIENTO-F. POTENCIA', icon: 'git-merge', description: 'Transformadores de Corriente: Aislamiento y F. Potencia.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO (GΩ)' },
        { type: 'info', label: 'Primario - Secundario' },
        { name: 'ra_ps_05', label: '0.5 min', type: 'number' }, { name: 'ra_ps_1', label: '1 min', type: 'number' }, { name: 'ra_ps_2', label: '2 min', type: 'number' }, { name: 'ra_ps_3', label: '3 min', type: 'number' }, { name: 'ra_ps_4', label: '4 min', type: 'number' }, { name: 'ra_ps_5', label: '5 min', type: 'number' }, { name: 'ra_ps_6', label: '6 min', type: 'number' }, { name: 'ra_ps_7', label: '7 min', type: 'number' }, { name: 'ra_ps_8', label: '8 min', type: 'number' }, { name: 'ra_ps_9', label: '9 min', type: 'number' }, { name: 'ra_ps_10', label: '10 min', type: 'number' }, { name: 'ra_ps_abs', label: 'Absorción', type: 'number' }, { name: 'ra_ps_pol', label: 'Polarización', type: 'number' },
        { type: 'info', label: 'Primario - Tierra' },
        { name: 'ra_pt_05', label: '0.5 min', type: 'number' }, { name: 'ra_pt_1', label: '1 min', type: 'number' }, { name: 'ra_pt_2', label: '2 min', type: 'number' }, { name: 'ra_pt_3', label: '3 min', type: 'number' }, { name: 'ra_pt_4', label: '4 min', type: 'number' }, { name: 'ra_pt_5', label: '5 min', type: 'number' }, { name: 'ra_pt_6', label: '6 min', type: 'number' }, { name: 'ra_pt_7', label: '7 min', type: 'number' }, { name: 'ra_pt_8', label: '8 min', type: 'number' }, { name: 'ra_pt_9', label: '9 min', type: 'number' }, { name: 'ra_pt_10', label: '10 min', type: 'number' }, { name: 'ra_pt_abs', label: 'Absorción', type: 'number' }, { name: 'ra_pt_pol', label: 'Polarización', type: 'number' },
        { type: 'info', label: 'Secundario - Tierra' },
        { name: 'ra_st_05', label: '0.5 min', type: 'number' }, { name: 'ra_st_1', label: '1 min', type: 'number' }, { name: 'ra_st_2', label: '2 min', type: 'number' }, { name: 'ra_st_3', label: '3 min', type: 'number' }, { name: 'ra_st_4', label: '4 min', type: 'number' }, { name: 'ra_st_5', label: '5 min', type: 'number' }, { name: 'ra_st_6', label: '6 min', type: 'number' }, { name: 'ra_st_7', label: '7 min', type: 'number' }, { name: 'ra_st_8', label: '8 min', type: 'number' }, { name: 'ra_st_9', label: '9 min', type: 'number' }, { name: 'ra_st_10', label: '10 min', type: 'number' }, { name: 'ra_st_abs', label: 'Absorción', type: 'number' }, { name: 'ra_st_pol', label: 'Polarización', type: 'number' },
        { type: 'header', label: '3.2 FACTOR DE POTENCIA' },
        { type: 'info', label: 'Primario - Secundario (CHL)' },
        { name: 'fp_ps_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'fp_ps_pot', label: 'Potencia (W)', type: 'number' }, { name: 'fp_ps_med', label: 'PF Medido (%)', type: 'number' }, { name: 'fp_ps_corr2', label: 'FP Corregido (%)', type: 'number' }, { name: 'fp_ps_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'info', label: 'Primario - Tierra (CH)' },
        { name: 'fp_pt_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'fp_pt_pot', label: 'Potencia (W)', type: 'number' }, { name: 'fp_pt_med', label: 'PF Medido (%)', type: 'number' }, { name: 'fp_pt_corr2', label: 'FP Corregido (%)', type: 'number' }, { name: 'fp_pt_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'info', label: 'Secundario - Tierra (CL)' },
        { name: 'fp_st_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'fp_st_pot', label: 'Potencia (W)', type: 'number' }, { name: 'fp_st_med', label: 'PF Medido (%)', type: 'number' }, { name: 'fp_st_corr2', label: 'FP Corregido (%)', type: 'number' }, { name: 'fp_st_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Megger Fluke', 'Doble M4000'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F017', name: '17 CPP-RTC-F017 REGISTRO TRANSF DE CORRIENTE ARROLLADOS-EXCITACION', icon: 'git-merge', description: 'Transformadores de Corriente: Arrollados y Excitación.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3.1 RESISTENCIA DE ARROLLADOS (Ω) y CORRIENTE DE EXCITACIÓN (mA)' },
        { type: 'info', label: 'Núcleo 1: 1S1-1S2' },
        { name: 'n1_1_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n1_1_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n1_1_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n1_1_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 1: 1S1-1S4' },
        { name: 'n1_2_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n1_2_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n1_2_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n1_2_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 1: 1S1-1S5' },
        { name: 'n1_3_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n1_3_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n1_3_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n1_3_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 1: 1S2-1S3' },
        { name: 'n1_4_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n1_4_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n1_4_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n1_4_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 2: 2S1-2S2' },
        { name: 'n2_1_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n2_1_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n2_1_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n2_1_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 2: 2S1-2S4' },
        { name: 'n2_2_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n2_2_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n2_2_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n2_2_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 2: 2S1-2S5' },
        { name: 'n2_3_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n2_3_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n2_3_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n2_3_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 2: 2S2-2S3' },
        { name: 'n2_4_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n2_4_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n2_4_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n2_4_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 3: 3S1-3S2' },
        { name: 'n3_1_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n3_1_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n3_1_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n3_1_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 3: 3S1-3S4' },
        { name: 'n3_2_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n3_2_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n3_2_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n3_2_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 3: 3S1-3S5' },
        { name: 'n3_3_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n3_3_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n3_3_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n3_3_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Núcleo 3: 3S2-3S3' },
        { name: 'n3_4_res', label: 'Resistencia Medida (Ω)', type: 'number' }, { name: 'n3_4_v', label: 'Voltaje de Excitación Aplicado', type: 'number' }, { name: 'n3_4_i', label: 'Corriente de Excitación Medida', type: 'number' }, { name: 'n3_4_crit', label: 'Criterio Curva Saturación', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Omicron CT Analyzer'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F018A', name: '18 CPP-RTC-F018-A REGISTRO TRANSF DE CORRIENTE TTR-POLARIDAD', icon: 'git-merge', description: 'Transformadores de Corriente: TTR y Polaridad.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3.1 RELACIÓN DE TRANSFORMACIÓN (TTR) Y POLARIDAD' },
        { type: 'info', label: 'Núcleo 1: 1S1-1S2' },
        { name: 'ttr1_1_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr1_1_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr1_1_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr1_1_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 1: 1S1-1S4' },
        { name: 'ttr1_2_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr1_2_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr1_2_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr1_2_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 1: 1S1-1S5' },
        { name: 'ttr1_3_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr1_3_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr1_3_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr1_3_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 1: 1S2-1S3' },
        { name: 'ttr1_4_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr1_4_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr1_4_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr1_4_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 2: 2S1-2S2' },
        { name: 'ttr2_1_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr2_1_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr2_1_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr2_1_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 2: 2S1-2S4' },
        { name: 'ttr2_2_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr2_2_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr2_2_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr2_2_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 2: 2S1-2S5' },
        { name: 'ttr2_3_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr2_3_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr2_3_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr2_3_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 2: 2S2-2S3' },
        { name: 'ttr2_4_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr2_4_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr2_4_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr2_4_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 3: 3S1-3S2' },
        { name: 'ttr3_1_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr3_1_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr3_1_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr3_1_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'Núcleo 3: 3S1-3S4' },
        { name: 'ttr3_2_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr3_2_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr3_2_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr3_2_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Omicron CT Analyzer'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F019', name: '19 CPP-RPI-F019 REGISTRO TRANSF. DE POTENCIAL IND. AISLAMIENTO-TTR-F. POTENC.', icon: 'git-branch', description: 'Transformadores de Potencial Inductivo.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO (GΩ)' },
        { type: 'info', label: 'Primario - Secundario' },
        { name: 'ra_ps_1', label: '1 min', type: 'number' }, { name: 'ra_ps_10', label: '10 min', type: 'number' }, { name: 'ra_ps_pol', label: 'Polarización', type: 'number' },
        { type: 'info', label: 'Primario - Tierra' },
        { name: 'ra_pt_1', label: '1 min', type: 'number' }, { name: 'ra_pt_10', label: '10 min', type: 'number' }, { name: 'ra_pt_pol', label: 'Polarización', type: 'number' },
        { type: 'info', label: 'Secundario - Tierra' },
        { name: 'ra_st_1', label: '1 min', type: 'number' }, { name: 'ra_st_10', label: '10 min', type: 'number' }, { name: 'ra_st_pol', label: 'Polarización', type: 'number' },
        { type: 'header', label: '3.2 RELACIÓN DE TRANSFORMACIÓN Y POLARIDAD' },
        { type: 'info', label: 'H1-H2 / X1-X2' },
        { name: 'ttr_x_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr_x_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr_x_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr_x_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'info', label: 'H1-H2 / Y1-Y2' },
        { name: 'ttr_y_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr_y_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr_y_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr_y_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'header', label: '3.3 FACTOR DE POTENCIA' },
        { type: 'info', label: 'Primario - Secundario (CHL)' },
        { name: 'fp_ps_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'fp_ps_pot', label: 'Potencia (W)', type: 'number' }, { name: 'fp_ps_med', label: 'PF Medido (%)', type: 'number' }, { name: 'fp_ps_corr2', label: 'FP Corregido (%)', type: 'number' }, { name: 'fp_ps_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'info', label: 'Primario - Tierra (CH)' },
        { name: 'fp_pt_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'fp_pt_pot', label: 'Potencia (W)', type: 'number' }, { name: 'fp_pt_med', label: 'PF Medido (%)', type: 'number' }, { name: 'fp_pt_corr2', label: 'FP Corregido (%)', type: 'number' }, { name: 'fp_pt_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Teraohm', 'Megger Fluke'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F020', name: '20 CPP-RPC-F020 REGISTRO TRANSF. DE POTENCIAL CAP. AISLAMIENTO-TTR-F. POTEN.', icon: 'git-branch', description: 'Transformadores de Potencial Capacitivo.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'TAG del Equipo', type: 'text', required: true },
        { name: 'modelo', label: 'Modelo', type: 'text' },
        { name: 'fabricante', label: 'Fabricante', type: 'text' },
        { name: 'serial_fabrica', label: 'Serial de Fábrica', type: 'text' },
        { name: 'tension_nominal', label: 'Tensión Nominal (kV)', type: 'number' },
        { name: 'ano_fabricacion', label: 'Año de Fabricación', type: 'number' },
        { type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO (GΩ)' },
        { type: 'info', label: 'Terminal de Alta - Tap de Voltaje' },
        { name: 'ra_at_tap_1', label: '1 min', type: 'number' }, { name: 'ra_at_tap_10', label: '10 min', type: 'number' }, { name: 'ra_at_tap_pol', label: 'Polarización', type: 'number' },
        { type: 'info', label: 'Tap de Voltaje - Tierra' },
        { name: 'ra_tap_t_1', label: '1 min', type: 'number' }, { name: 'ra_tap_t_10', label: '10 min', type: 'number' }, { name: 'ra_tap_t_pol', label: 'Polarización', type: 'number' },
        { type: 'header', label: '3.2 RELACIÓN DE TRANSFORMACIÓN (TTR) DEL DIVISOR' },
        { type: 'info', label: 'Divisor Capacitivo Completo' },
        { name: 'ttr_cap_teor', label: 'Relación Teórica', type: 'number' }, { name: 'ttr_cap_med', label: 'Relación Medida', type: 'number' }, { name: 'ttr_cap_desv', label: 'Desviación (%)', type: 'number' }, { name: 'ttr_cap_pol', label: 'Polaridad', type: 'select', options: ['Sustractiva', 'Aditiva'] },
        { type: 'header', label: '3.3 FACTOR DE POTENCIA Y CAPACITANCIA (C1 y C2)' },
        { type: 'info', label: 'Capacitor de Alta Tensión (C1)' },
        { name: 'fp_c1_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'fp_c1_pot', label: 'Potencia (W)', type: 'number' }, { name: 'fp_c1_med', label: 'PF Medido (%)', type: 'number' }, { name: 'fp_c1_corr2', label: 'FP Corregido (%)', type: 'number' }, { name: 'fp_c1_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'info', label: 'Capacitor de Media Tensión (C2)' },
        { name: 'fp_c2_corr', label: 'Corriente (mA)', type: 'number' }, { name: 'fp_c2_pot', label: 'Potencia (W)', type: 'number' }, { name: 'fp_c2_med', label: 'PF Medido (%)', type: 'number' }, { name: 'fp_c2_corr2', label: 'FP Corregido (%)', type: 'number' }, { name: 'fp_c2_cap', label: 'Capacitancia (pF)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Teraohm', 'Megger Fluke'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F024', name: '24 CPP-RBA-F024 REGISTRO BANCO DE BATERIAS', icon: 'battery', description: 'Registro de banco de baterías.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN (TAG)', type: 'text', required: true },
        { name: 'modelo', label: 'MODELO BANCO', type: 'text' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'serial_fabrica', label: 'SERIAL / N°', type: 'text' },
        { name: 'celdas', label: 'CELDAS', type: 'number' },
        { name: 'tension_nominal', label: 'TEN. NOMINAL (V)', type: 'number' },
        { name: 'ano_fabricacion', label: 'AÑO DE FABRICACIÓN', type: 'number' },
        { type: 'header', label: '3.1 MEDICIONES EN CELDAS INDIVIDUALES' },
        { type: 'info', label: 'Celdas 1 a 10' },
        { name: 'c1_n', label: 'C1: Nivel de Electrolito', type: 'text' }, { name: 'c1_g', label: 'C1: Gravedad Específica', type: 'number' }, { name: 'c1_v', label: 'C1: Voltaje (V)', type: 'number' },
        { name: 'c2_n', label: 'C2: Nivel de Electrolito', type: 'text' }, { name: 'c2_g', label: 'C2: Gravedad Específica', type: 'number' }, { name: 'c2_v', label: 'C2: Voltaje (V)', type: 'number' },
        { name: 'c3_n', label: 'C3: Nivel de Electrolito', type: 'text' }, { name: 'c3_g', label: 'C3: Gravedad Específica', type: 'number' }, { name: 'c3_v', label: 'C3: Voltaje (V)', type: 'number' },
        { name: 'c4_n', label: 'C4: Nivel de Electrolito', type: 'text' }, { name: 'c4_g', label: 'C4: Gravedad Específica', type: 'number' }, { name: 'c4_v', label: 'C4: Voltaje (V)', type: 'number' },
        { name: 'c5_n', label: 'C5: Nivel de Electrolito', type: 'text' }, { name: 'c5_g', label: 'C5: Gravedad Específica', type: 'number' }, { name: 'c5_v', label: 'C5: Voltaje (V)', type: 'number' },
        { name: 'c6_n', label: 'C6: Nivel de Electrolito', type: 'text' }, { name: 'c6_g', label: 'C6: Gravedad Específica', type: 'number' }, { name: 'c6_v', label: 'C6: Voltaje (V)', type: 'number' },
        { name: 'c7_n', label: 'C7: Nivel de Electrolito', type: 'text' }, { name: 'c7_g', label: 'C7: Gravedad Específica', type: 'number' }, { name: 'c7_v', label: 'C7: Voltaje (V)', type: 'number' },
        { name: 'c8_n', label: 'C8: Nivel de Electrolito', type: 'text' }, { name: 'c8_g', label: 'C8: Gravedad Específica', type: 'number' }, { name: 'c8_v', label: 'C8: Voltaje (V)', type: 'number' },
        { name: 'c9_n', label: 'C9: Nivel de Electrolito', type: 'text' }, { name: 'c9_g', label: 'C9: Gravedad Específica', type: 'number' }, { name: 'c9_v', label: 'C9: Voltaje (V)', type: 'number' },
        { name: 'c10_n', label: 'C10: Nivel de Electrolito', type: 'text' }, { name: 'c10_g', label: 'C10: Gravedad Específica', type: 'number' }, { name: 'c10_v', label: 'C10: Voltaje (V)', type: 'number' },
        { type: 'info', label: 'Celdas 11 a 20' },
        { name: 'c11_n', label: 'C11: Nivel de Electrolito', type: 'text' }, { name: 'c11_g', label: 'C11: Gravedad Específica', type: 'number' }, { name: 'c11_v', label: 'C11: Voltaje (V)', type: 'number' },
        { name: 'c12_n', label: 'C12: Nivel de Electrolito', type: 'text' }, { name: 'c12_g', label: 'C12: Gravedad Específica', type: 'number' }, { name: 'c12_v', label: 'C12: Voltaje (V)', type: 'number' },
        { name: 'c13_n', label: 'C13: Nivel de Electrolito', type: 'text' }, { name: 'c13_g', label: 'C13: Gravedad Específica', type: 'number' }, { name: 'c13_v', label: 'C13: Voltaje (V)', type: 'number' },
        { name: 'c14_n', label: 'C14: Nivel de Electrolito', type: 'text' }, { name: 'c14_g', label: 'C14: Gravedad Específica', type: 'number' }, { name: 'c14_v', label: 'C14: Voltaje (V)', type: 'number' },
        { name: 'c15_n', label: 'C15: Nivel de Electrolito', type: 'text' }, { name: 'c15_g', label: 'C15: Gravedad Específica', type: 'number' }, { name: 'c15_v', label: 'C15: Voltaje (V)', type: 'number' },
        { name: 'c16_n', label: 'C16: Nivel de Electrolito', type: 'text' }, { name: 'c16_g', label: 'C16: Gravedad Específica', type: 'number' }, { name: 'c16_v', label: 'C16: Voltaje (V)', type: 'number' },
        { name: 'c17_n', label: 'C17: Nivel de Electrolito', type: 'text' }, { name: 'c17_g', label: 'C17: Gravedad Específica', type: 'number' }, { name: 'c17_v', label: 'C17: Voltaje (V)', type: 'number' },
        { name: 'c18_n', label: 'C18: Nivel de Electrolito', type: 'text' }, { name: 'c18_g', label: 'C18: Gravedad Específica', type: 'number' }, { name: 'c18_v', label: 'C18: Voltaje (V)', type: 'number' },
        { name: 'c19_n', label: 'C19: Nivel de Electrolito', type: 'text' }, { name: 'c19_g', label: 'C19: Gravedad Específica', type: 'number' }, { name: 'c19_v', label: 'C19: Voltaje (V)', type: 'number' },
        { name: 'c20_n', label: 'C20: Nivel de Electrolito', type: 'text' }, { name: 'c20_g', label: 'C20: Gravedad Específica', type: 'number' }, { name: 'c20_v', label: 'C20: Voltaje (V)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F025', name: '25 CPP-RCP-F025 REGISTRO CABLES DE POTENCIA', icon: 'cable', description: 'Registro de cables de potencia.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN (TAG)', type: 'text', required: true },
        { name: 'tipo_aislamiento', label: 'TIPO DE AISLAMIENTO', type: 'text' },
        { name: 'fabricante_calibre', label: 'FABRICANTE / CALIBRE', type: 'text' },
        { name: 'longitud_total', label: 'LONGITUD TOTAL (mts)', type: 'number' },
        { name: 'ten_operacion', label: 'TEN. OPERACIÓN (kV)', type: 'number' },
        { name: 'ano_instalacion', label: 'AÑO DE INSTALACIÓN', type: 'number' },
        { type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO PRE-HIPOT (GΩ)' },
        { type: 'info', label: 'Fase R (Conductor vs Pantalla + Tierra)' },
        { name: 'r_v_ap', label: 'Voltaje Aplicado', type: 'text' }, { name: 'r_1min', label: '1 min (GΩ)', type: 'number' }, { name: 'r_10min', label: '10 min (GΩ)', type: 'number' }, { name: 'r_pol', label: 'de Polarización (Pol)', type: 'number' },
        { type: 'info', label: 'Fase S (Conductor vs Pantalla + Tierra)' },
        { name: 's_v_ap', label: 'Voltaje Aplicado', type: 'text' }, { name: 's_1min', label: '1 min (GΩ)', type: 'number' }, { name: 's_10min', label: '10 min (GΩ)', type: 'number' }, { name: 's_pol', label: 'de Polarización (Pol)', type: 'number' },
        { type: 'info', label: 'Fase T (Conductor vs Pantalla + Tierra)' },
        { name: 't_v_ap', label: 'Voltaje Aplicado', type: 'text' }, { name: 't_1min', label: '1 min (GΩ)', type: 'number' }, { name: 't_10min', label: '10 min (GΩ)', type: 'number' }, { name: 't_pol', label: 'de Polarización (Pol)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F026', name: '26 CPP-RME-F026 REGISTRO MOTORES ELECTRICOS', icon: 'settings', description: 'Registro de motores eléctricos.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN (TAG)', type: 'text', required: true },
        { name: 'potencia', label: 'POTENCIA (HP/kW)', type: 'text' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'corriente_nom', label: 'CORRIENTE NOMINAL (A)', type: 'number' },
        { name: 'ten_nominal', label: 'TEN. NOMINAL (V)', type: 'number' },
        { name: 'rpm_frame', label: 'RPM / FRAME', type: 'text' },
        { type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO ESTATOR (GΩ) A 1 KV DC' },
        { type: 'info', label: 'Bobinado Estatorico Fase R vs Tierra' },
        { name: 'me_r_1', label: '1 min (GΩ)', type: 'number' }, { name: 'me_r_10', label: '10 min (GΩ)', type: 'number' }, { name: 'me_r_pol', label: 'Índice de Polarización', type: 'number' },
        { type: 'info', label: 'Bobinado Estatorico Fase S vs Tierra' },
        { name: 'me_s_1', label: '1 min (GΩ)', type: 'number' }, { name: 'me_s_10', label: '10 min (GΩ)', type: 'number' }, { name: 'me_s_pol', label: 'Índice de Polarización', type: 'number' },
        { type: 'info', label: 'Bobinado Estatorico Fase T vs Tierra' },
        { name: 'me_t_1', label: '1 min (GΩ)', type: 'number' }, { name: 'me_t_10', label: '10 min (GΩ)', type: 'number' }, { name: 'me_t_pol', label: 'Índice de Polarización', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Teraohm', 'Megger Fluke'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F027', name: '27 CPP-RMT-F027 REGISTRO MALLA TIERRA_CAIDA DE POTENCIAL', icon: 'zap', description: 'Malla de tierra y caída de potencial.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN DE MALLA', type: 'text', required: true },
        { name: 'metodo', label: 'MÉTODO DE ENSAYO', type: 'text' },
        { name: 'fab_config', label: 'FABRICANTE / CONFIG.', type: 'text' },
        { name: 'tipo_terreno', label: 'TIPO DE TERRENO', type: 'text' },
        { name: 'area', label: 'ÁREA ESTIMADA (m²)', type: 'number' },
        { name: 'criterio', label: 'CRITERIO DE DISEÑO', type: 'text' },
        { type: 'header', label: '3.1 CURVA DE RESISTENCIA VS DISTANCIA INTERELECTRÓDICA' },
        { type: 'info', label: 'Distancia: 3 mts' },
        { name: 'd3_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd3_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd3_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd3_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Distancia: 5 mts' },
        { name: 'd5_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd5_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd5_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd5_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Distancia: 10 mts' },
        { name: 'd10_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd10_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd10_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd10_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Distancia: 15 mts' },
        { name: 'd15_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd15_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd15_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd15_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Distancia: 20 mts' },
        { name: 'd20_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd20_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd20_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd20_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Distancia: 22 mts' },
        { name: 'd22_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd22_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd22_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd22_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Distancia: 25 mts' },
        { name: 'd25_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd25_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd25_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd25_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Distancia: 30 mts' },
        { name: 'd30_ns', label: 'Dirección / Eje N-S (Ω)', type: 'number' }, { name: 'd30_eo', label: 'Dirección / Eje E-O (Ω)', type: 'number' }, { name: 'd30_prom', label: 'Promedio (Ω)', type: 'number' }, { name: 'd30_dic', label: 'Estado Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Megger de Tierra', 'Telurómetro (Metrel / DET14C)'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F028', name: '28 CPP-RCM-F028 REGISTRO CENTRO CONTROL DE MOTORES', icon: 'server', description: 'Centro de control de motores (CCM).', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN CCM', type: 'text', required: true },
        { name: 'n_columnas', label: 'N° DE COLUMNAS', type: 'number' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'tension_nom', label: 'TENSIÓN NOMINAL (V)', type: 'number' },
        { name: 'corriente_barras', label: 'CORRIENTE DE BARRAS (A)', type: 'number' },
        { name: 'ano_vigencia', label: 'AÑO DE VIGENCIA', type: 'number' },
        { type: 'header', label: '3.1 MEDICIONES FASE A TIERRA Y ENTRE FASES (GΩ) - 1 KV DC' },
        { type: 'info', label: 'Barras Principales (Entrada)' },
        { name: 'ccm_b_rt', label: 'Fase R - Tierra', type: 'number' }, { name: 'ccm_b_st', label: 'Fase S - Tierra', type: 'number' }, { name: 'ccm_b_tt', label: 'Fase T - Tierra', type: 'number' }, { name: 'ccm_b_rs', label: 'Fase R - S', type: 'number' }, { name: 'ccm_b_st2', label: 'Fase S - T', type: 'number' }, { name: 'ccm_b_tr', label: 'Fase T - R', type: 'number' }, { name: 'ccm_b_dic', label: 'Dictamen', type: 'select', options: ['Pasó', 'No Pasó'] },
        { type: 'info', label: 'Cubículo General N° 1' },
        { name: 'ccm_c1_rt', label: 'Fase R - Tierra', type: 'number' }, { name: 'ccm_c1_st', label: 'Fase S - Tierra', type: 'number' }, { name: 'ccm_c1_tt', label: 'Fase T - Tierra', type: 'number' }, { name: 'ccm_c1_rs', label: 'Fase R - S', type: 'number' }, { name: 'ccm_c1_st2', label: 'Fase S - T', type: 'number' }, { name: 'ccm_c1_tr', label: 'Fase T - R', type: 'number' }, { name: 'ccm_c1_dic', label: 'Dictamen', type: 'select', options: ['Pasó', 'No Pasó'] },
        { type: 'info', label: 'Cubículo General N° 2' },
        { name: 'ccm_c2_rt', label: 'Fase R - Tierra', type: 'number' }, { name: 'ccm_c2_st', label: 'Fase S - Tierra', type: 'number' }, { name: 'ccm_c2_tt', label: 'Fase T - Tierra', type: 'number' }, { name: 'ccm_c2_rs', label: 'Fase R - S', type: 'number' }, { name: 'ccm_c2_st2', label: 'Fase S - T', type: 'number' }, { name: 'ccm_c2_tr', label: 'Fase T - R', type: 'number' }, { name: 'ccm_c2_dic', label: 'Dictamen', type: 'select', options: ['Pasó', 'No Pasó'] },
        { type: 'info', label: 'Cubículo General N° 3' },
        { name: 'ccm_c3_rt', label: 'Fase R - Tierra', type: 'number' }, { name: 'ccm_c3_st', label: 'Fase S - Tierra', type: 'number' }, { name: 'ccm_c3_tt', label: 'Fase T - Tierra', type: 'number' }, { name: 'ccm_c3_rs', label: 'Fase R - S', type: 'number' }, { name: 'ccm_c3_st2', label: 'Fase S - T', type: 'number' }, { name: 'ccm_c3_tr', label: 'Fase T - R', type: 'number' }, { name: 'ccm_c3_dic', label: 'Dictamen', type: 'select', options: ['Pasó', 'No Pasó'] },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Teraohm', 'Megger Fluke'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F029', name: '29 CPP-RSI-F029 REGISTRO SISTEMA ININTERRUMPIDO', icon: 'battery-charging', description: 'UPS / Sistema ininterrumpido.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN UPS (TAG)', type: 'text', required: true },
        { name: 'modelo', label: 'MODELO / SERIE', type: 'text' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'capacidad_nom', label: 'CAPACIDAD NOMINAL (kVA)', type: 'number' },
        { name: 'ten_ent_sal', label: 'TEN. ENTRADA/SALIDA (V)', type: 'text' },
        { name: 'autonomia', label: 'AUTONOMÍA DISEÑO (Min)', type: 'number' },
        { type: 'header', label: '3.1 MEDICIONES EN MÓDULO RECTIFICADOR / INVERSOR' },
        { type: 'info', label: 'Linea Comercial de Entrada' },
        { name: 'ups_e_trs', label: 'Tensión R-S (V)', type: 'number' }, { name: 'ups_e_tst', label: 'Tensión S-T (V)', type: 'number' }, { name: 'ups_e_ttr', label: 'Tensión T-R (V)', type: 'number' }, { name: 'ups_e_ir', label: 'Corriente Fase R (A)', type: 'number' }, { name: 'ups_e_is', label: 'Corriente Fase S (A)', type: 'number' }, { name: 'ups_e_it', label: 'Corriente Fase T (A)', type: 'number' }, { name: 'ups_e_hz', label: 'Frecuencia (Hz)', type: 'number' },
        { type: 'info', label: 'Salida del Inversor (Carga)' },
        { name: 'ups_s_trs', label: 'Tensión R-S (V)', type: 'number' }, { name: 'ups_s_tst', label: 'Tensión S-T (V)', type: 'number' }, { name: 'ups_s_ttr', label: 'Tensión T-R (V)', type: 'number' }, { name: 'ups_s_ir', label: 'Corriente Fase R (A)', type: 'number' }, { name: 'ups_s_is', label: 'Corriente Fase S (A)', type: 'number' }, { name: 'ups_s_it', label: 'Corriente Fase T (A)', type: 'number' }, { name: 'ups_s_hz', label: 'Frecuencia (Hz)', type: 'number' },
        { type: 'info', label: 'Linea de Bypass de Emergencia' },
        { name: 'ups_b_trs', label: 'Tensión R-S (V)', type: 'number' }, { name: 'ups_b_tst', label: 'Tensión S-T (V)', type: 'number' }, { name: 'ups_b_ttr', label: 'Tensión T-R (V)', type: 'number' }, { name: 'ups_b_ir', label: 'Corriente Fase R (A)', type: 'number' }, { name: 'ups_b_is', label: 'Corriente Fase S (A)', type: 'number' }, { name: 'ups_b_it', label: 'Corriente Fase T (A)', type: 'number' }, { name: 'ups_b_hz', label: 'Frecuencia (Hz)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F030', name: '30 CPP-RTA-F030 REGISTRO TABLEROS', icon: 'layout-panel-left', description: 'Tableros eléctricos.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN TABLERO', type: 'text', required: true },
        { name: 'modelo', label: 'MODELO / TIPO', type: 'text' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'tension_max', label: 'TENSIÓN MÁXIMA (V)', type: 'number' },
        { name: 'corriente_prin', label: 'CORRIENTE PRINCIPAL (A)', type: 'number' },
        { name: 'ano_vigencia', label: 'AÑO DE VIGENCIA', type: 'number' },
        { type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO (GΩ) A 1 KV DC' },
        { type: 'info', label: 'Fase R vs Tierra (Interruptor Cerrado)' },
        { name: 'rta_r_05', label: '0.5 min (GΩ)', type: 'number' }, { name: 'rta_r_1', label: '1.0 min (GΩ)', type: 'number' }, { name: 'rta_r_abs', label: 'Índice Absorción', type: 'number' }, { name: 'rta_r_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Fase S vs Tierra (Interruptor Cerrado)' },
        { name: 'rta_s_05', label: '0.5 min (GΩ)', type: 'number' }, { name: 'rta_s_1', label: '1.0 min (GΩ)', type: 'number' }, { name: 'rta_s_abs', label: 'Índice Absorción', type: 'number' }, { name: 'rta_s_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Fase T vs Tierra (Interruptor Cerrado)' },
        { name: 'rta_t_05', label: '0.5 min (GΩ)', type: 'number' }, { name: 'rta_t_1', label: '1.0 min (GΩ)', type: 'number' }, { name: 'rta_t_abs', label: 'Índice Absorción', type: 'number' }, { name: 'rta_t_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Fase R vs Fase S (Entre Barras)' },
        { name: 'rta_rs_05', label: '0.5 min (GΩ)', type: 'number' }, { name: 'rta_rs_1', label: '1.0 min (GΩ)', type: 'number' }, { name: 'rta_rs_abs', label: 'Índice Absorción', type: 'number' }, { name: 'rta_rs_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Fase S vs Fase T (Entre Barras)' },
        { name: 'rta_st_05', label: '0.5 min (GΩ)', type: 'number' }, { name: 'rta_st_1', label: '1.0 min (GΩ)', type: 'number' }, { name: 'rta_st_abs', label: 'Índice Absorción', type: 'number' }, { name: 'rta_st_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'select', options: ['Teraohm', 'Megger Fluke'] },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F031', name: '31 CPP-RRN-F031 REGISTRO RESISTENCIA DEL NEUTRO', icon: 'minus', description: 'Resistencia del neutro.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN NGR (TAG)', type: 'text', required: true },
        { name: 'resistencia_nom', label: 'RESISTENCIA NOMINAL (Ω)', type: 'number' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'corriente_max', label: 'CORRIENTE MÁXIMA (A)', type: 'number' },
        { name: 'tension_diseno', label: 'TENSIÓN DE DISEÑO (V)', type: 'number' },
        { name: 'tiempo_sopor', label: 'TIEMPO DE SOPORTE (Seg)', type: 'number' },
        { type: 'header', label: '3.1 EVALUACIÓN DIELÉCTRICA Y VALOR ÓHMICO DE LA RESISTENCIA' },
        { type: 'info', label: 'Valor de Resistencia Óhmica Fría (Ω)' },
        { name: 'rrn_o_esp', label: 'Especificación de Placa', type: 'number' }, { name: 'rrn_o_med', label: 'Valor Medido', type: 'number' }, { name: 'rrn_o_desv', label: 'Desviación (%)', type: 'number' }, { name: 'rrn_o_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'info', label: 'Resistencia de Aislamiento (GΩ) a 1kV' },
        { name: 'rrn_a_esp', label: 'Especificación de Placa', type: 'number' }, { name: 'rrn_a_med', label: 'Valor Medido', type: 'number' }, { name: 'rrn_a_desv', label: 'Desviación (%)', type: 'text' }, { name: 'rrn_a_dic', label: 'Dictamen', type: 'select', options: ['Conforme', 'No Conforme'] },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F032', name: '32 CPP-RBC-F032 REGISTRO BANCO DE CAPACITORES', icon: 'layers', description: 'Banco de capacitores.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN BANCO (TAG)', type: 'text', required: true },
        { name: 'potencia_react', label: 'POTENCIA REACTIVA (kVAR)', type: 'number' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'configuracion', label: 'CONFIGURACIÓN', type: 'text' },
        { name: 'tension_nominal', label: 'TENSIÓN NOMINAL (V)', type: 'number' },
        { name: 'cap_teorica', label: 'CAPACITANCIA TEÓRICA (µF)', type: 'number' },
        { type: 'header', label: '3.1 VALORES DE CAPACITANCIA MEDIDA POR FASE' },
        { type: 'info', label: 'Fase R' },
        { name: 'rbc_r_nom', label: 'Capacitancia Nominal (µF)', type: 'number' }, { name: 'rbc_r_med', label: 'Capacitancia Medida (µF)', type: 'number' }, { name: 'rbc_r_err', label: 'Error Porcentual (%)', type: 'number' }, { name: 'rbc_r_aisl', label: 'Aislamiento vs Tierra (GΩ)', type: 'number' },
        { type: 'info', label: 'Fase S' },
        { name: 'rbc_s_nom', label: 'Capacitancia Nominal (µF)', type: 'number' }, { name: 'rbc_s_med', label: 'Capacitancia Medida (µF)', type: 'number' }, { name: 'rbc_s_err', label: 'Error Porcentual (%)', type: 'number' }, { name: 'rbc_s_aisl', label: 'Aislamiento vs Tierra (GΩ)', type: 'number' },
        { type: 'info', label: 'Fase T' },
        { name: 'rbc_t_nom', label: 'Capacitancia Nominal (µF)', type: 'number' }, { name: 'rbc_t_med', label: 'Capacitancia Medida (µF)', type: 'number' }, { name: 'rbc_t_err', label: 'Error Porcentual (%)', type: 'number' }, { name: 'rbc_t_aisl', label: 'Aislamiento vs Tierra (GΩ)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F033', name: '33 CPP-RDM-F033 REGISTRO DISPOSITIVO DE MEDICION VOLTAJE-CORRIENTE', icon: 'gauge', description: 'Dispositivo de medición de voltaje y corriente.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN DEL DISP.', type: 'text', required: true },
        { name: 'modelo', label: 'MODELO / TIPO DI', type: 'text' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'clase_prec', label: 'CLASE DE PRECISIÓN', type: 'text' },
        { name: 'relacion', label: 'RELACIÓN DE TC / TP', type: 'text' },
        { name: 'rango', label: 'RANGO DE ESCALA', type: 'text' },
        { type: 'header', label: '3.1 ENSAYO DE VERIFICACIÓN DE ESCALA POR PORCENTAJE' },
        { type: 'info', label: 'Fase R - 50%' },
        { name: 'rdm_r50_v_iny', label: 'Voltaje Inyectado (V)', type: 'number' }, { name: 'rdm_r50_v_lei', label: 'Voltaje Leído (V)', type: 'number' }, { name: 'rdm_r50_v_err', label: 'Error V (%)', type: 'number' }, { name: 'rdm_r50_i_iny', label: 'Corriente Inyectada (A)', type: 'number' }, { name: 'rdm_r50_i_lei', label: 'Corriente Leída (A)', type: 'number' }, { name: 'rdm_r50_i_err', label: 'Error I (%)', type: 'number' },
        { type: 'info', label: 'Fase R - 100%' },
        { name: 'rdm_r100_v_iny', label: 'Voltaje Inyectado (V)', type: 'number' }, { name: 'rdm_r100_v_lei', label: 'Voltaje Leído (V)', type: 'number' }, { name: 'rdm_r100_v_err', label: 'Error V (%)', type: 'number' }, { name: 'rdm_r100_i_iny', label: 'Corriente Inyectada (A)', type: 'number' }, { name: 'rdm_r100_i_lei', label: 'Corriente Leída (A)', type: 'number' }, { name: 'rdm_r100_i_err', label: 'Error I (%)', type: 'number' },
        { type: 'info', label: 'Fase S - 50%' },
        { name: 'rdm_s50_v_iny', label: 'Voltaje Inyectado (V)', type: 'number' }, { name: 'rdm_s50_v_lei', label: 'Voltaje Leído (V)', type: 'number' }, { name: 'rdm_s50_v_err', label: 'Error V (%)', type: 'number' }, { name: 'rdm_s50_i_iny', label: 'Corriente Inyectada (A)', type: 'number' }, { name: 'rdm_s50_i_lei', label: 'Corriente Leída (A)', type: 'number' }, { name: 'rdm_s50_i_err', label: 'Error I (%)', type: 'number' },
        { type: 'info', label: 'Fase S - 100%' },
        { name: 'rdm_s100_v_iny', label: 'Voltaje Inyectado (V)', type: 'number' }, { name: 'rdm_s100_v_lei', label: 'Voltaje Leído (V)', type: 'number' }, { name: 'rdm_s100_v_err', label: 'Error V (%)', type: 'number' }, { name: 'rdm_s100_i_iny', label: 'Corriente Inyectada (A)', type: 'number' }, { name: 'rdm_s100_i_lei', label: 'Corriente Leída (A)', type: 'number' }, { name: 'rdm_s100_i_err', label: 'Error I (%)', type: 'number' },
        { type: 'info', label: 'Fase T - 50%' },
        { name: 'rdm_t50_v_iny', label: 'Voltaje Inyectado (V)', type: 'number' }, { name: 'rdm_t50_v_lei', label: 'Voltaje Leído (V)', type: 'number' }, { name: 'rdm_t50_v_err', label: 'Error V (%)', type: 'number' }, { name: 'rdm_t50_i_iny', label: 'Corriente Inyectada (A)', type: 'number' }, { name: 'rdm_t50_i_lei', label: 'Corriente Leída (A)', type: 'number' }, { name: 'rdm_t50_i_err', label: 'Error I (%)', type: 'number' },
        { type: 'info', label: 'Fase T - 100%' },
        { name: 'rdm_t100_v_iny', label: 'Voltaje Inyectado (V)', type: 'number' }, { name: 'rdm_t100_v_lei', label: 'Voltaje Leído (V)', type: 'number' }, { name: 'rdm_t100_v_err', label: 'Error V (%)', type: 'number' }, { name: 'rdm_t100_i_iny', label: 'Corriente Inyectada (A)', type: 'number' }, { name: 'rdm_t100_i_lei', label: 'Corriente Leída (A)', type: 'number' }, { name: 'rdm_t100_i_err', label: 'Error I (%)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F034', name: '34 CPP-RDM-F034 REGISTRO DISPOSITIVO DE MEDICION POTENCIA', icon: 'gauge-circle', description: 'Dispositivo de medición de potencia.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL EQUIPO BAJO PRUEBA (ACTIVO)' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN (TAG)', type: 'text', required: true },
        { name: 'modelo', label: 'MODELO', type: 'text' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'serial', label: 'SERIAL DE FÁBRIC.', type: 'text' },
        { name: 'ano_fab', label: 'AÑO DE FABRICACIÓN', type: 'number' },
        { name: 'relacion', label: 'RELACIÓN PT / CT', type: 'text' },
        { type: 'header', label: '3.1 PRUEBA DE MEDIDOR DE POTENCIA ACTIVA (kW)' },
        { type: 'info', label: 'Corriente Fase A (Ia) | 342°' },
        { name: 'pa_ia_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pa_ia_esp', label: 'Nivel Esperado (kW)', type: 'number' }, { name: 'pa_ia_min', label: 'Rango Mín. (kW)', type: 'number' }, { name: 'pa_ia_max', label: 'Rango Máx. (kW)', type: 'number' }, { name: 'pa_ia_med', label: 'Potencia Medida (kW)', type: 'number' }, { name: 'pa_ia_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Voltaje Fase A (Va) | 0°' },
        { name: 'pa_va_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pa_va_esp', label: 'Nivel Esperado (kW)', type: 'number' }, { name: 'pa_va_min', label: 'Rango Mín. (kW)', type: 'number' }, { name: 'pa_va_max', label: 'Rango Máx. (kW)', type: 'number' }, { name: 'pa_va_med', label: 'Potencia Medida (kW)', type: 'number' }, { name: 'pa_va_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Corriente Fase B (Ib) | 102°' },
        { name: 'pa_ib_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pa_ib_esp', label: 'Nivel Esperado (kW)', type: 'number' }, { name: 'pa_ib_min', label: 'Rango Mín. (kW)', type: 'number' }, { name: 'pa_ib_max', label: 'Rango Máx. (kW)', type: 'number' }, { name: 'pa_ib_med', label: 'Potencia Medida (kW)', type: 'number' }, { name: 'pa_ib_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Voltaje Fase B (Vb) | 120°' },
        { name: 'pa_vb_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pa_vb_esp', label: 'Nivel Esperado (kW)', type: 'number' }, { name: 'pa_vb_min', label: 'Rango Mín. (kW)', type: 'number' }, { name: 'pa_vb_max', label: 'Rango Máx. (kW)', type: 'number' }, { name: 'pa_vb_med', label: 'Potencia Medida (kW)', type: 'number' }, { name: 'pa_vb_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Corriente Fase C (Ic) | 222°' },
        { name: 'pa_ic_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pa_ic_esp', label: 'Nivel Esperado (kW)', type: 'number' }, { name: 'pa_ic_min', label: 'Rango Mín. (kW)', type: 'number' }, { name: 'pa_ic_max', label: 'Rango Máx. (kW)', type: 'number' }, { name: 'pa_ic_med', label: 'Potencia Medida (kW)', type: 'number' }, { name: 'pa_ic_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Voltaje Fase C (Vc) | 240°' },
        { name: 'pa_vc_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pa_vc_esp', label: 'Nivel Esperado (kW)', type: 'number' }, { name: 'pa_vc_min', label: 'Rango Mín. (kW)', type: 'number' }, { name: 'pa_vc_max', label: 'Rango Máx. (kW)', type: 'number' }, { name: 'pa_vc_med', label: 'Potencia Medida (kW)', type: 'number' }, { name: 'pa_vc_err', label: 'Error (%)', type: 'number' },
        { type: 'header', label: '3.2 PRUEBA DE MEDIDOR DE POTENCIA REACTIVA (kVAR)' },
        { type: 'info', label: 'Corriente Fase A (Ia) | 288°' },
        { name: 'pr_ia_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pr_ia_esp', label: 'Nivel Esperado (kVAR)', type: 'number' }, { name: 'pr_ia_min', label: 'Rango Mín. (kVAR)', type: 'number' }, { name: 'pr_ia_max', label: 'Rango Máx. (kVAR)', type: 'number' }, { name: 'pr_ia_med', label: 'Potencia Medida (kVAR)', type: 'number' }, { name: 'pr_ia_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Voltaje Fase A (Va) | 0°' },
        { name: 'pr_va_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pr_va_esp', label: 'Nivel Esperado (kVAR)', type: 'number' }, { name: 'pr_va_min', label: 'Rango Mín. (kVAR)', type: 'number' }, { name: 'pr_va_max', label: 'Rango Máx. (kVAR)', type: 'number' }, { name: 'pr_va_med', label: 'Potencia Medida (kVAR)', type: 'number' }, { name: 'pr_va_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Corriente Fase B (Ib) | 48°' },
        { name: 'pr_ib_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pr_ib_esp', label: 'Nivel Esperado (kVAR)', type: 'number' }, { name: 'pr_ib_min', label: 'Rango Mín. (kVAR)', type: 'number' }, { name: 'pr_ib_max', label: 'Rango Máx. (kVAR)', type: 'number' }, { name: 'pr_ib_med', label: 'Potencia Medida (kVAR)', type: 'number' }, { name: 'pr_ib_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Voltaje Fase B (Vb) | 120°' },
        { name: 'pr_vb_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pr_vb_esp', label: 'Nivel Esperado (kVAR)', type: 'number' }, { name: 'pr_vb_min', label: 'Rango Mín. (kVAR)', type: 'number' }, { name: 'pr_vb_max', label: 'Rango Máx. (kVAR)', type: 'number' }, { name: 'pr_vb_med', label: 'Potencia Medida (kVAR)', type: 'number' }, { name: 'pr_vb_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Corriente Fase C (Ic) | 168°' },
        { name: 'pr_ic_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pr_ic_esp', label: 'Nivel Esperado (kVAR)', type: 'number' }, { name: 'pr_ic_min', label: 'Rango Mín. (kVAR)', type: 'number' }, { name: 'pr_ic_max', label: 'Rango Máx. (kVAR)', type: 'number' }, { name: 'pr_ic_med', label: 'Potencia Medida (kVAR)', type: 'number' }, { name: 'pr_ic_err', label: 'Error (%)', type: 'number' },
        { type: 'info', label: 'Voltaje Fase C (Vc) | 240°' },
        { name: 'pr_vc_iny', label: 'Corriente / Voltaje Inyectado', type: 'number' }, { name: 'pr_vc_esp', label: 'Nivel Esperado (kVAR)', type: 'number' }, { name: 'pr_vc_min', label: 'Rango Mín. (kVAR)', type: 'number' }, { name: 'pr_vc_max', label: 'Rango Máx. (kVAR)', type: 'number' }, { name: 'pr_vc_med', label: 'Potencia Medida (kVAR)', type: 'number' }, { name: 'pr_vc_err', label: 'Error (%)', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] },
    { id: 'F035', name: '35 CPP-RCA-F035 REGISTRO CONDENSADOR DE ACOPLAMIENTO', icon: 'plug-2', description: 'Condensador de acoplamiento.', fields: [
        { type: 'header', label: '1. DATOS GENERALES DEL SERVICIO Y UBICACIÓN' },
        { name: 'codigo_servicio', label: 'Código de Servicio', type: 'text' },
        { name: 'fecha_ejecucion', label: 'Fecha de Ejecución', type: 'date' },
        { name: 'servicio', label: 'Servicio', type: 'text' },
        { name: 'control', label: 'Control', type: 'text' },
        { name: 'lugar_planta', label: 'Lugar / Planta', type: 'text' },
        { name: 'ubicacion_especifica', label: 'Ubicación Específica', type: 'location' },
        { type: 'header', label: '2. ESPECIFICACIONES TÉCNICAS DEL ACTIVO' },
        { name: 'tag_equipo', label: 'IDENTIFICACIÓN (TAG)', type: 'text', required: true },
        { name: 'modelo', label: 'MODELO / TIPO', type: 'text' },
        { name: 'fabricante', label: 'FABRICANTE', type: 'text' },
        { name: 'serial', label: 'SERIAL DE FÁBRIC.', type: 'text' },
        { name: 'tension_nom', label: 'TEN. NOMINAL (kV)', type: 'number' },
        { name: 'cap_nom', label: 'CAPACITANCIA NOMINAL', type: 'number' },
        { type: 'header', label: '3.1 RESISTENCIA DE AISLAMIENTO (GΩ) A 2.5 KV DC' },
        { type: 'info', label: 'Fase R (Terminal de Alta vs Tierra)' },
        { name: 'rca_r_05', label: '0.5 min', type: 'number' }, { name: 'rca_r_1', label: '1.0 min', type: 'number' }, { name: 'rca_r_2', label: '2.0 min', type: 'number' }, { name: 'rca_r_3', label: '3.0 min', type: 'number' }, { name: 'rca_r_4', label: '4.0 min', type: 'number' }, { name: 'rca_r_5', label: '5.0 min', type: 'number' }, { name: 'rca_r_6', label: '6.0 min', type: 'number' }, { name: 'rca_r_7', label: '7.0 min', type: 'number' }, { name: 'rca_r_8', label: '8.0 min', type: 'number' }, { name: 'rca_r_9', label: '9.0 min', type: 'number' }, { name: 'rca_r_10', label: '10 min', type: 'number' }, { name: 'rca_r_abs', label: 'I. Absorción', type: 'number' }, { name: 'rca_r_pol', label: 'I. Polarización', type: 'number' },
        { type: 'info', label: 'Fase S (Terminal de Alta vs Tierra)' },
        { name: 'rca_s_05', label: '0.5 min', type: 'number' }, { name: 'rca_s_1', label: '1.0 min', type: 'number' }, { name: 'rca_s_2', label: '2.0 min', type: 'number' }, { name: 'rca_s_3', label: '3.0 min', type: 'number' }, { name: 'rca_s_4', label: '4.0 min', type: 'number' }, { name: 'rca_s_5', label: '5.0 min', type: 'number' }, { name: 'rca_s_6', label: '6.0 min', type: 'number' }, { name: 'rca_s_7', label: '7.0 min', type: 'number' }, { name: 'rca_s_8', label: '8.0 min', type: 'number' }, { name: 'rca_s_9', label: '9.0 min', type: 'number' }, { name: 'rca_s_10', label: '10 min', type: 'number' }, { name: 'rca_s_abs', label: 'I. Absorción', type: 'number' }, { name: 'rca_s_pol', label: 'I. Polarización', type: 'number' },
        { type: 'info', label: 'Fase T (Terminal de Alta vs Tierra)' },
        { name: 'rca_t_05', label: '0.5 min', type: 'number' }, { name: 'rca_t_1', label: '1.0 min', type: 'number' }, { name: 'rca_t_2', label: '2.0 min', type: 'number' }, { name: 'rca_t_3', label: '3.0 min', type: 'number' }, { name: 'rca_t_4', label: '4.0 min', type: 'number' }, { name: 'rca_t_5', label: '5.0 min', type: 'number' }, { name: 'rca_t_6', label: '6.0 min', type: 'number' }, { name: 'rca_t_7', label: '7.0 min', type: 'number' }, { name: 'rca_t_8', label: '8.0 min', type: 'number' }, { name: 'rca_t_9', label: '9.0 min', type: 'number' }, { name: 'rca_t_10', label: '10 min', type: 'number' }, { name: 'rca_t_abs', label: 'I. Absorción', type: 'number' }, { name: 'rca_t_pol', label: 'I. Polarización', type: 'number' },
        { type: 'header', label: '3.2 MEDICIÓN DE CAPACITANCIA Y FACTOR DE POTENCIA' },
        { type: 'info', label: 'Fase R' },
        { name: 'rca_c_r_vp', label: 'Voltaje Prueba (kV)', type: 'number', defaultValue: 10 }, { name: 'rca_c_r_i', label: 'Corriente (mA)', type: 'number' }, { name: 'rca_c_r_w', label: 'Potencia (W)', type: 'number' }, { name: 'rca_c_r_fpm', label: 'FP Medido (%)', type: 'number' }, { name: 'rca_c_r_fc', label: 'Fact. Corr.', type: 'number', defaultValue: 1.00 }, { name: 'rca_c_r_fpc', label: 'FP Corregido (%)', type: 'number', defaultValue: 0.00 }, { name: 'rca_c_r_cap', label: 'Capacitancia Medida (nF)', type: 'number' }, { name: 'rca_c_r_des', label: 'Desviación', type: 'number' },
        { type: 'info', label: 'Fase S' },
        { name: 'rca_c_s_vp', label: 'Voltaje Prueba (kV)', type: 'number', defaultValue: 10 }, { name: 'rca_c_s_i', label: 'Corriente (mA)', type: 'number' }, { name: 'rca_c_s_w', label: 'Potencia (W)', type: 'number' }, { name: 'rca_c_s_fpm', label: 'FP Medido (%)', type: 'number' }, { name: 'rca_c_s_fc', label: 'Fact. Corr.', type: 'number', defaultValue: 1.00 }, { name: 'rca_c_s_fpc', label: 'FP Corregido (%)', type: 'number', defaultValue: 0.00 }, { name: 'rca_c_s_cap', label: 'Capacitancia Medida (nF)', type: 'number' }, { name: 'rca_c_s_des', label: 'Desviación', type: 'number' },
        { type: 'info', label: 'Fase T' },
        { name: 'rca_c_t_vp', label: 'Voltaje Prueba (kV)', type: 'number', defaultValue: 10 }, { name: 'rca_c_t_i', label: 'Corriente (mA)', type: 'number' }, { name: 'rca_c_t_w', label: 'Potencia (W)', type: 'number' }, { name: 'rca_c_t_fpm', label: 'FP Medido (%)', type: 'number' }, { name: 'rca_c_t_fc', label: 'Fact. Corr.', type: 'number', defaultValue: 1.00 }, { name: 'rca_c_t_fpc', label: 'FP Corregido (%)', type: 'number', defaultValue: 0.00 }, { name: 'rca_c_t_cap', label: 'Capacitancia Medida (nF)', type: 'number' }, { name: 'rca_c_t_des', label: 'Desviación', type: 'number' },
        { type: 'header', label: '4. OBSERVACIONES Y CONFORMIDAD' },
        { name: 'equipo_prueba', label: 'Equipo de Prueba / Patrón', type: 'textarea' },
        { name: 'obs_tecnicas', label: 'Observaciones Técnicas Adicionales', type: 'textarea' },
        { name: 'foto', label: 'Foto del Ensayo', type: 'file' },
        { type: 'header', label: '5. PROTOCOLO DE REVISIÓN Y RESPONSABILIDADES' },
        { name: 'realizado_por', label: 'Realizado por', type: 'text' },
        { name: 'revisado_por', label: 'Revisado por', type: 'text' },
        { name: 'recibido_por', label: 'Recibido por (Cliente)', type: 'text' }
    ] }
];

// Estado de la aplicación
let appState = {
    records: JSON.parse(localStorage.getItem('fieldlog_records')) || [],
    currentView: 'dashboard'
};

// Utilidades
const saveRecords = () => localStorage.setItem('fieldlog_records', JSON.stringify(appState.records));
const generateId = () => 'FL-' + Math.random().toString(36).substr(2, 6).toUpperCase();
const formatDate = (isoString) => new Date(isoString).toLocaleString('es-ES');

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNavigation();
    initDashboard();
    initTemplates();
    initForm();
    initHistory();
    
    // Simular sincronización
    setTimeout(() => {
        const syncStatus = document.getElementById('syncStatus');
        syncStatus.classList.remove('offline');
        syncStatus.classList.add('online');
        syncStatus.innerHTML = '<i data-lucide="wifi"></i><span>Sincronizado</span>';
        lucide.createIcons();
    }, 2000);
});

// Navegación
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links li');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Quitar active
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Cambiar vista
            const viewId = link.getAttribute('data-view');
            document.querySelectorAll('.view').forEach(v => {
                v.classList.remove('active-view');
                v.classList.add('hidden-view');
            });
            document.getElementById(viewId).classList.remove('hidden-view');
            document.getElementById(viewId).classList.add('active-view');
            
            appState.currentView = viewId;
            
            // Actualizar datos según la vista
            if(viewId === 'dashboard') initDashboard();
            if(viewId === 'history') initHistory();
        });
    });
}

// Dashboard
function initDashboard() {
    document.getElementById('statTotalRecords').textContent = appState.records.length;
    document.getElementById('statTemplates').textContent = templates.length;
    // Simular registros pendientes de sync (ej. 10% aleatorio)
    document.getElementById('statPendingSync').textContent = Math.floor(appState.records.length * 0.1) || 0;

    const tbody = document.getElementById('recentRecordsBody');
    tbody.innerHTML = '';
    const recent = [...appState.records].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    
    if (recent.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: var(--text-secondary);">No hay registros recientes</td></tr>';
        return;
    }

    recent.forEach(record => {
        const tr = document.createElement('tr');
        const template = templates.find(t => t.id === record.templateId);
        tr.innerHTML = `
            <td><strong>${record.id}</strong></td>
            <td>${template ? template.name : 'Desconocida'}</td>
            <td>${formatDate(record.date)}</td>
            <td><span class="status-badge status-sync">Sincronizado</span></td>
        `;
        tbody.appendChild(tr);
    });
}

// Plantillas
function initTemplates() {
    const select = document.getElementById('templateSelect');
    const grid = document.getElementById('templatesGrid');
    
    templates.forEach(t => {
        // Para el select del form
        const option = document.createElement('option');
        option.value = t.id;
        option.textContent = t.name;
        select.appendChild(option);

        // Para la vista de plantillas
        const card = document.createElement('div');
        card.className = 'template-card glass-panel';
        card.innerHTML = `
            <div class="template-icon"><i data-lucide="${t.icon}"></i></div>
            <h3>${t.name}</h3>
            <p>${t.description}</p>
        `;
        grid.appendChild(card);
    });
    lucide.createIcons();

    select.addEventListener('change', (e) => renderForm(e.target.value));
}

// Formulario Dinámico
function renderForm(templateId) {
    const container = document.getElementById('dynamicFormContainer');
    const formArea = document.getElementById('formFieldsArea');
    const template = templates.find(t => t.id === templateId);
    
    formArea.innerHTML = '';
    
    template.fields.forEach(field => {
        const group = document.createElement('div');
        
        if (field.type === 'header') {
            group.className = 'form-group full-width';
            group.style.gridColumn = '1 / -1';
            group.innerHTML = `<h3 style="margin-top: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); color: var(--accent-neon); font-size: 1.1rem; font-family: 'Outfit', sans-serif;">${field.label}</h3>`;
            formArea.appendChild(group);
            return;
        }
        
        if (field.type === 'info') {
            group.className = 'form-group full-width';
            group.style.gridColumn = '1 / -1';
            group.innerHTML = `<div style="background: rgba(0, 242, 254, 0.05); padding: 0.5rem 1rem; border-left: 3px solid var(--accent-neon); margin-top: 0.5rem; font-weight: 500; border-radius: 4px;">${field.label}</div>`;
            formArea.appendChild(group);
            return;
        }
          if (field.type === 'table') {
              group.className = 'form-group full-width';
              group.style.gridColumn = '1 / -1';
              group.style.overflowX = 'auto';
              
              let thead = '<thead><tr>';
              field.columns.forEach(col => {
                  thead += `<th style="padding: 8px; border: 1px solid var(--border-color); background: rgba(0, 242, 254, 0.1); text-align: center; color: var(--text-light); font-size: 0.85rem;">${col.label}</th>`;
              });
              thead += '</tr></thead>';
              
              let tbody = '<tbody>';
              field.rows.forEach(row => {
                  tbody += '<tr>';
                  field.columns.forEach(col => {
                      tbody += `<td style="padding: 4px; border: 1px solid var(--border-color); text-align: center;">`;
                      const inputName = `${col.name}_${row.id}`;
                      if (col.type === 'label') {
                          tbody += `<span style="color: var(--text-light); font-weight: 500;">${row[col.name] || row.label || row.id}</span>`;
                      } else if (col.type === 'checkbox') {
                          tbody += `<input type="checkbox" name="${inputName}" style="width: 18px; height: 18px; accent-color: var(--accent-neon); cursor: pointer;">`;
                      } else if (col.type === 'number') {
                          tbody += `<input type="number" name="${inputName}" style="width: 100%; min-width: 60px; padding: 4px; background: rgba(255,255,255,0.05); border: 1px solid var(--border-color); color: var(--text-light); border-radius: 4px; text-align: center;" step="any">`;
                      } else {
                          tbody += `<input type="text" name="${inputName}" style="width: 100%; min-width: 60px; padding: 4px; background: rgba(255,255,255,0.05); border: 1px solid var(--border-color); color: var(--text-light); border-radius: 4px;">`;
                      }
                      tbody += `</td>`;
                  });
                  tbody += '</tr>';
              });
              tbody += '</tbody>';
              
              group.innerHTML = `<table style="width: 100%; border-collapse: collapse; margin-top: 1rem;">${thead}${tbody}</table>`;
              formArea.appendChild(group);
              return;
          }


        group.className = 'form-group' + (field.type === 'textarea' ? ' full-width' : '');
        if (field.type === 'textarea' || field.type === 'file' || field.type === 'location') group.style.gridColumn = '1 / -1';
        
        let inputHtml = '';
        
        if (field.type === 'select') {
            const options = field.options.map(o => `<option value="${o}">${o}</option>`).join('');
            inputHtml = `
                <div class="custom-select">
                    <select name="${field.name}" ${field.required ? 'required' : ''}>
                        <option value="" disabled selected>Seleccione...</option>
                        ${options}
                    </select>
                    <i data-lucide="chevron-down" class="select-icon"></i>
                </div>`;
        } else if (field.type === 'textarea') {
            inputHtml = `<textarea name="${field.name}" rows="3" ${field.required ? 'required' : ''}></textarea>`;
        } else if (field.type === 'location') {
            inputHtml = `
                <div class="geo-group">
                    <input type="text" name="${field.name}" placeholder="Lat, Lng" readonly ${field.required ? 'required' : ''}>
                    <button type="button" class="btn-geo" onclick="getGeoLocation(this)" title="Obtener Ubicación Actual">
                        <i data-lucide="map-pin"></i>
                    </button>
                </div>`;
        } else if (field.type === 'file') {
             inputHtml = `<input type="file" name="${field.name}" accept="image/*">`;
        } else {
            inputHtml = `<input type="${field.type}" name="${field.name}" ${field.required ? 'required' : ''}>`;
        }

        group.innerHTML = `<label>${field.label} ${field.required ? '<span style="color:#ef4444">*</span>' : ''}</label>${inputHtml}`;
        formArea.appendChild(group);
    });

    container.style.display = 'block';
    lucide.createIcons();
    initChartsForTemplate(templateId, formArea);
}

let currentChart = null;

function initChartsForTemplate(templateId, formArea) {
    if (currentChart) {
        currentChart.destroy();
        currentChart = null;
    }
    
    if (templateId !== 'F007' && templateId !== 'F008') return;
    
    const chartContainer = document.createElement('div');
    chartContainer.className = 'form-group full-width glass-panel';
    chartContainer.style.gridColumn = '1 / -1';
    chartContainer.style.marginTop = '2rem';
    chartContainer.innerHTML = `
        <h3 style="margin-bottom: 1rem; color: var(--accent-neon); font-family: 'Outfit', sans-serif;">Análisis Gráfico</h3>
        <canvas id="analysisChart" width="400" height="200"></canvas>
    `;
    formArea.appendChild(chartContainer);
    
    const ctx = document.getElementById('analysisChart').getContext('2d');
    const form = document.getElementById('fieldRecordForm');
    
    if (templateId === 'F007') {
        const inputs = ['fq_agua_medida', 'fq_acidez_medida', 'fq_tension_medida', 'fq_rigidez_medida', 'fq_factor_medida', 'fq_color_medida'];
        const labels = ['Agua (PPM)', 'Acidez Total (mgKOH/g)', 'Tensión Inter. (din/cm)', 'Rigidez (kV)', 'FP (%)', 'Color'];
        const limits = [35, 0.02, 40, 30, 0.5, 2.0];
        
        currentChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Valor Medido',
                        data: [0, 0, 0, 0, 0, 0],
                        backgroundColor: 'rgba(0, 242, 254, 0.6)',
                        borderColor: 'rgba(0, 242, 254, 1)',
                        borderWidth: 1
                    },
                    {
                        label: 'Límite',
                        data: limits,
                        type: 'line',
                        borderColor: '#ef4444',
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 4
                    }
                ]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } } }
        });
        
        form.addEventListener('input', () => {
            currentChart.data.datasets[0].data = inputs.map(name => parseFloat(form.elements[name]?.value) || 0);
            currentChart.update();
        });
        
    } else if (templateId === 'F008') {
        const inputs = ['dga_h2_res', 'dga_ch4_res', 'dga_c2h2_res', 'dga_c2h4_res', 'dga_c2h6_res', 'dga_co_res', 'dga_co2_res'];
        const labels = ['H2', 'CH4', 'C2H2', 'C2H4', 'C2H6', 'CO', 'CO2'];
        const limits = [100, 120, 1, 50, 65, 350, 2500];
        
        currentChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Concentración (PPM)',
                        data: [0, 0, 0, 0, 0, 0, 0],
                        backgroundColor: 'rgba(79, 172, 254, 0.6)',
                        borderColor: 'rgba(79, 172, 254, 1)',
                        borderWidth: 1
                    },
                    {
                        label: 'Límite Máximo',
                        data: limits,
                        type: 'line',
                        borderColor: '#f59e0b',
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 4
                    }
                ]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true } } }
        });
        
        form.addEventListener('input', () => {
            currentChart.data.datasets[0].data = inputs.map(name => parseFloat(form.elements[name]?.value) || 0);
            currentChart.update();
        });
    }
}

window.getGeoLocation = function(btn) {
    const input = btn.previousElementSibling;
    btn.innerHTML = '<i data-lucide="loader" class="spin"></i>';
    lucide.createIcons();
    
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                input.value = `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`;
                btn.innerHTML = '<i data-lucide="check"></i>';
                lucide.createIcons();
                setTimeout(() => { btn.innerHTML = '<i data-lucide="map-pin"></i>'; lucide.createIcons(); }, 2000);
            },
            (error) => {
                alert("Error obteniendo ubicación. Asegurese de dar permisos.");
                btn.innerHTML = '<i data-lucide="map-pin"></i>';
                lucide.createIcons();
            }
        );
    } else {
        alert("Geolocalización no soportada");
    }
}

// Guardar Registro
function initForm() {
    const form = document.getElementById('fieldRecordForm');
    const btnCancel = document.getElementById('btnCancelRecord');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const templateId = document.getElementById('templateSelect').value;
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            // Simplificación para el archivo (solo guarda nombre por LocalStorage constraints)
            if(value instanceof File) {
                data[key] = value.name ? value.name : 'Sin archivo';
            } else {
                data[key] = value;
            }
        }

        const newRecord = {
            id: generateId(),
            templateId,
            date: new Date().toISOString(),
            data
        };

        appState.records.push(newRecord);
        saveRecords();
        
        alert(`Registro ${newRecord.id} guardado con éxito!`);
        form.reset();
        document.getElementById('dynamicFormContainer').style.display = 'none';
        document.getElementById('templateSelect').value = '';
        
        // Volver a dashboard
        document.querySelector('[data-view="dashboard"]').click();
    });

    btnCancel.addEventListener('click', () => {
        form.reset();
        document.getElementById('dynamicFormContainer').style.display = 'none';
        document.getElementById('templateSelect').value = '';
    });
}

// Historial y Exportación
function initHistory() {
    const tbody = document.getElementById('historyBody');
    const searchInput = document.getElementById('searchInput');
    
    const renderTable = (recordsToRender) => {
        tbody.innerHTML = '';
        if (recordsToRender.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No se encontraron registros</td></tr>';
            return;
        }

        recordsToRender.sort((a,b) => new Date(b.date) - new Date(a.date)).forEach(record => {
            const template = templates.find(t => t.id === record.templateId);
            const tr = document.createElement('tr');
            
            // Buscar si hay un campo de ubicación para mostrar
            let loc = 'N/A';
            if(record.data.ubicacion) loc = record.data.ubicacion;

            tr.innerHTML = `
                <td><strong>${record.id}</strong></td>
                <td>${template ? template.name : 'Desconocida'}</td>
                <td>${formatDate(record.date)}</td>
                <td>${loc}</td>
                <td>
                    <button class="btn-icon" onclick="viewRecord('${record.id}')" title="Ver Detalle"><i data-lucide="eye"></i></button>
                    <button class="btn-icon" onclick="deleteRecord('${record.id}')" title="Eliminar"><i data-lucide="trash-2"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        lucide.createIcons();
    };

    renderTable(appState.records);

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = appState.records.filter(r => 
            r.id.toLowerCase().includes(term) || 
            (templates.find(t=>t.id===r.templateId)?.name.toLowerCase().includes(term))
        );
        renderTable(filtered);
    });

    // Exportación CSV
    document.getElementById('btnExportCSV').addEventListener('click', () => {
        if(appState.records.length === 0) { alert('No hay datos para exportar'); return; }
        
        let csvContent = "data:text/csv;charset=utf-8,ID,Plantilla,Fecha,Datos JSON\n";
        appState.records.forEach(r => {
            const templateName = templates.find(t => t.id === r.templateId)?.name || '';
            const row = `${r.id},"${templateName}","${formatDate(r.date)}","${JSON.stringify(r.data).replace(/"/g, '""')}"`;
            csvContent += row + "\n";
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `fieldlog_export_${new Date().getTime()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

window.deleteRecord = function(id) {
    if(confirm(`¿Estás seguro de eliminar el registro ${id}?`)) {
        appState.records = appState.records.filter(r => r.id !== id);
        saveRecords();
        initHistory();
    }
}

// Modal View
window.viewRecord = function(id) {
    const record = appState.records.find(r => r.id === id);
    if(!record) return;
    
    const template = templates.find(t => t.id === record.templateId);
    const modalBody = document.getElementById('modalRecordDetails');
    
    let detailsHtml = `
        <div class="print-header" style="text-align: center; margin-bottom: 2rem; border-bottom: 2px solid var(--border-color); padding-bottom: 1.5rem;">
            <!-- Logo principal -->
            <img src="logo.jpg" alt="CONGEDE Logo" onerror="this.onerror=null; this.src='logo.png'; this.onerror=function(){this.style.display='none'; this.nextElementSibling.style.display='block';};" style="max-height: 80px; object-fit: contain;">
            <!-- Texto alternativo (fallback) si no se encuentra la imagen logo.png o logo.jpg -->
            <div style="display: none; font-family: 'Outfit', sans-serif;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                    <span style="color: #dc2626; font-size: 2.5rem; font-weight: bold;">C<span style="font-size: 1.5rem;">⟲</span></span>
                    <h1 style="color: #1e3a8a; font-size: 2.5rem; margin: 0; font-weight: 800; letter-spacing: 1px;">CONGEDE</h1>
                </div>
                <p style="margin: 0; font-size: 1rem; color: #111; font-weight: 600; letter-spacing: 0.5px;">Gestión y Desarrollo Energético</p>
            </div>
        </div>
        <div style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
            <p><strong>ID:</strong> ${record.id}</p>
            <p><strong>Plantilla:</strong> ${template ? template.name : record.templateId}</p>
            <p><strong>Fecha:</strong> ${formatDate(record.date)}</p>
        </div>
        <div class="form-grid">
    `;

    for (const [key, value] of Object.entries(record.data)) {
        const fieldDef = template?.fields.find(f => f.name === key);
        const label = fieldDef ? fieldDef.label : key;
        detailsHtml += `
            <div class="glass-panel-light">
                <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 4px;">${label}</p>
                <p style="font-weight: 500;">${value || '-'}</p>
            </div>
        `;
    }

    detailsHtml += `</div>`;
    modalBody.innerHTML = detailsHtml;
    
    document.getElementById('recordModal').classList.remove('hidden');
}

document.getElementById('btnCloseModal').addEventListener('click', () => {
    document.getElementById('recordModal').classList.add('hidden');
});

document.getElementById('btnPrintRecord').addEventListener('click', () => {
    window.print();
});

document.getElementById('btnExportPDF').addEventListener('click', () => {
    const element = document.getElementById('modalRecordDetails');
    const opt = {
      margin:       10,
      filename:     'registro_campo.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    // Si la librería html2pdf cargó correctamente, exportar
    if (typeof html2pdf !== 'undefined') {
        html2pdf().set(opt).from(element).save();
    } else {
        alert('La librería PDF no pudo cargar. Comprueba tu conexión a internet.');
    }
});




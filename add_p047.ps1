$filePath = "c:\Users\OMAR2\OneDrive\Desktop\Proyecto 1\app.js"
$content = Get-Content -Path $filePath -Raw

# 1. Insert the 'table' field renderer inside renderForm()
$tableRenderer = @"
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
                          tbody += `<span style="color: var(--text-light); font-weight: 500;">${row.label || row.id}</span>`;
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

"@

$content = $content -replace "(if \(field.type === 'info'\) \{[\s\S]*?return;\s*\})", "`$1`n$tableRenderer"

# 2. Insert the P047 template
$p047Template = @"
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
"@

$content = $content -replace "(const templates = \[)", "`$1`n$p047Template"

Set-Content -Path $filePath -Value $content -Encoding UTF8
Write-Output "Template P047 added and table renderer injected successfully."

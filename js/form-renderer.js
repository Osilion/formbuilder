function renderForm() {
    const preview = document.getElementById('formPreview');
    let html = '<div class="container" id="printContainer">';
    
    // Render header
    html += renderHeader();
    
    // Render form content
    html += '<div class="form-content">';
    html += '<form id="generatedForm">';
    
    // Render sections
    currentForm.sections.forEach((section, index) => {
        html += renderSection(section, index);
    });
    
    // Render form actions
    html += `
        <div class="form-actions no-print">
            <button type="button" class="btn btn-reset" onclick="resetForm()">Reset</button>
            <button type="button" class="btn btn-primary" onclick="saveToPDF()">Save as PDF</button>
        </div>
    `;
    
    html += '</form>';
    html += '</div>';
    html += '</div>';
    
    preview.innerHTML = html;
    
    // Setup field click handlers
    setupFieldClickHandlers();
    
    // Setup form validation for preview
    setupFormValidation();
    
    // Setup drop zones
    setupDropZones();
}

function setupFormValidation() {
    const form = document.getElementById('generatedForm');
    if (!form) return;
    
    // Add submit handler for preview form
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Custom validation for checkbox groups
        const checkboxGroups = form.querySelectorAll('.checkbox-group[data-required="true"]');
        for (let group of checkboxGroups) {
            const checkboxes = group.querySelectorAll('input[type="checkbox"]');
            const checked = Array.from(checkboxes).some(cb => cb.checked);
            if (!checked) {
                const firstCheckbox = checkboxes[0];
                firstCheckbox.setCustomValidity('Please select at least one option');
                firstCheckbox.reportValidity();
                return false;
            } else {
                checkboxes.forEach(cb => cb.setCustomValidity(''));
            }
        }
        
        // Standard HTML5 validation
        if (!form.checkValidity()) {
            form.reportValidity();
            return false;
        }
        
        return true;
    });
    
    // Clear checkbox validation when any checkbox in a group is checked
    form.querySelectorAll('.checkbox-group-input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const groupId = this.dataset.groupId;
            const group = form.querySelector(`.checkbox-group[data-field-id="${groupId}"]`);
            if (group && group.dataset.required === 'true') {
                const checkboxes = group.querySelectorAll('input[type="checkbox"]');
                const checked = Array.from(checkboxes).some(cb => cb.checked);
                if (checked) {
                    checkboxes.forEach(cb => cb.setCustomValidity(''));
                }
            }
        });
    });
}

function renderHeader() {
    const header = currentForm.header;
    // Preload logo image to ensure proper dimensions
    let logoHtml = '';
    if (header.logo) {
        // Create a unique ID for the logo to ensure proper rendering
        const logoId = 'header-logo-' + Date.now();
        logoHtml = `<img id="${logoId}" src="${header.logo}" alt="Logo" class="logo" style="height: 60px !important; max-width: 200px !important; width: auto !important; object-fit: contain !important; display: block !important; flex-shrink: 0 !important;" onload="this.style.height='60px'; this.style.maxWidth='200px'; this.style.width='auto'; this.style.objectFit='contain'; this.style.display='block'; this.style.flexShrink='0';" />`;
    } else {
        logoHtml = '<div class="logo-placeholder">LOGO</div>';
    }
    
    return `
        <div class="header" style="background-color: ${header.backgroundColor}">
            <div class="header-left">
                ${logoHtml}
            </div>
            <div class="header-center">
                <h1>${header.title}</h1>
                <div class="subtitle">${header.subtitle}</div>
            </div>
            <div class="header-right">
                <div class="customer-name">${header.rightSection}</div>
            </div>
        </div>
    `;
}

function renderSection(section, index) {
    const borderColor = section.borderColor || '#e74c3c';
    let html = `
        <div class="section-wrapper" data-section-id="${section.id}" onclick="selectSection('${section.id}')">
            <div class="section-header" style="border-bottom-color: ${borderColor};">
                <input type="text" class="section-title-input" value="${section.title}" 
                       onchange="updateSectionTitle('${section.id}', this.value)"
                       placeholder="Section Title"
                       style="color: ${borderColor};"
                       onclick="event.stopPropagation();">
                <div class="section-actions" onclick="event.stopPropagation();">
                    <button class="btn btn-small" onclick="addRow('${section.id}')">Add Row</button>
                    <button class="btn btn-small btn-danger" onclick="deleteSection('${section.id}')">Delete</button>
                </div>
            </div>
            <div class="section">
                <h2 class="section-title" style="border-bottom-color: ${borderColor}; color: ${borderColor};">${section.title}</h2>
                <div class="section-rows">
    `;
    
    // Add drop zone at start for new rows
    html += `<div class="drop-zone row-drop-zone" data-section-id="${section.id}" data-drop-type="row"></div>`;
    
    // Render rows
    section.rows.sort((a, b) => a.order - b.order).forEach((row, rowIndex) => {
        html += renderRow(row, section.id);
        // Add drop zone after each row
        html += `<div class="drop-zone row-drop-zone" data-section-id="${section.id}" data-drop-type="row" data-insert-after="${row.id}"></div>`;
    });
    
    html += `
                </div>
            </div>
        </div>
    `;
    
    return html;
}

function renderRow(row, sectionId) {
    let html = `
        <div class="row-wrapper" data-row-id="${row.id}" onclick="selectRow('${row.id}', '${sectionId}')">
            <div class="row-header">
                <span class="row-label">Row ${row.order + 1}</span>
                <div class="row-actions">
                    <button class="btn btn-small" onclick="event.stopPropagation(); addColumn('${row.id}')">Add Column</button>
                    <button class="btn btn-small" onclick="event.stopPropagation(); addRow('${sectionId}', '${row.id}')">Add Row Below</button>
                    <button class="btn btn-small btn-danger" onclick="event.stopPropagation(); deleteRow('${sectionId}', '${row.id}')">Delete Row</button>
                </div>
            </div>
            <div class="form-row" style="display: flex; gap: 10px; margin-bottom: 10px;">
    `;
    
    // Render columns
    row.columns.forEach((column, colIndex) => {
        html += renderColumn(column, row.id, sectionId);
    });
    
    html += `
            </div>
        </div>
    `;
    
    return html;
}

function renderColumn(column, rowId, sectionId) {
    const section = currentForm.sections.find(s => s.id === sectionId);
    const row = section ? section.rows.find(r => r.id === rowId) : null;
    const canDelete = row && row.columns.length > 1;
    
    let html = `
        <div class="column-wrapper" data-column-id="${column.id}" style="flex: 1; min-width: 0;" data-row-id="${rowId}">
            <div class="column-header">
                <span class="column-label">Column</span>
                <div class="column-actions">
                    <button class="btn btn-small" onclick="event.stopPropagation(); addField('text', '${rowId}', '${column.id}')">Add Field</button>
                    ${canDelete ? `<button class="btn btn-small btn-danger" onclick="event.stopPropagation(); deleteColumn('${rowId}', '${column.id}')">Delete</button>` : ''}
                </div>
            </div>
            <div class="column-drop-zone drop-zone" data-row-id="${rowId}" data-column-id="${column.id}" data-drop-type="field"></div>
    `;
    
    // Render fields in column
    column.fields.sort((a, b) => a.order - b.order).forEach((field) => {
        html += renderField(field, sectionId, rowId, column.id);
        html += `<div class="drop-zone column-drop-zone" data-row-id="${rowId}" data-column-id="${column.id}" data-drop-type="field" data-insert-after="${field.id}"></div>`;
    });
    
    html += `
        </div>
    `;
    
    return html;
}

function renderField(field, sectionId, rowId, columnId) {
    const width = field.width ? `${field.width}%` : '100%';
    const height = field.height ? `${field.height}px` : '';
    const style = `width: ${width};${height ? ` height: ${height};` : ''}`;
    
    let html = `
        <div class="field-wrapper" data-field-id="${field.id}" style="${style}">
            <div class="field-actions">
                <span class="drag-handle" title="Drag to reorder">☰</span>
                <button onclick="event.stopPropagation(); moveFieldInColumn('${field.id}', '${rowId}', '${columnId}', 'up')" title="Move Up">↑</button>
                <button onclick="event.stopPropagation(); moveFieldInColumn('${field.id}', '${rowId}', '${columnId}', 'down')" title="Move Down">↓</button>
                <button onclick="event.stopPropagation(); selectFieldById('${field.id}', '${sectionId}', '${rowId}', '${columnId}')" title="Edit">✏️</button>
            </div>
            <div class="form-group" data-field-id="${field.id}">
    `;
    
    switch(field.type) {
        case 'text':
        case 'email':
        case 'tel':
        case 'date':
            html += renderInputField(field);
            break;
        case 'textarea':
            html += renderTextareaField(field);
            break;
        case 'select':
            html += renderSelectField(field);
            break;
        case 'radio-group':
            html += renderRadioGroup(field);
            break;
        case 'checkbox-group':
            html += renderCheckboxGroup(field);
            break;
        case 'image':
            html += renderImageField(field);
            break;
    }
    
    html += `
            </div>
        </div>
    `;
    
    return html;
}

function renderInputFieldHTML(field) {
    const requiredAttr = field.required ? 'required' : '';
    let inputType = field.type;
    let pattern = '';
    let inputMode = '';
    let step = '';
    let min = '';
    let max = '';
    
    // Handle text field validation
    if (field.type === 'text') {
        if (field.inputType === 'number') {
            inputType = 'number';
            inputMode = 'numeric';
            step = 'any';
            // Don't set min/max to allow negative numbers and decimals
        } else if (field.inputType === 'alphabetic') {
            // Only letters and spaces
            inputType = 'text';
            pattern = '^[A-Za-z\\s]*$';
            inputMode = 'text';
        } else if (field.inputType === 'alphanumeric') {
            // Letters, numbers, and spaces
            inputType = 'text';
            pattern = '^[A-Za-z0-9\\s]*$';
            inputMode = 'text';
        } else {
            // Regular text field
            inputType = 'text';
            inputMode = 'text';
        }
    }
    
    // Handle email validation - always use strict pattern
    if (field.type === 'email') {
        inputType = 'email';
        inputMode = 'email';
        // Always use strict email validation pattern
        pattern = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$';
    }
    
    // Handle phone validation
    let placeholder = field.placeholder || '';
    if (field.type === 'tel') {
        inputType = 'tel';
        if (field.phonePattern === 'us') {
            pattern = '^[0-9]{3}-[0-9]{3}-[0-9]{4}$';
            inputMode = 'tel';
            if (!field.placeholder) placeholder = '123-456-7890';
        } else if (field.phonePattern === 'international') {
            pattern = '^\\+?[0-9]{10,15}$';
            inputMode = 'tel';
            if (!field.placeholder) placeholder = '+1234567890';
        } else if (field.phonePattern === 'digits') {
            pattern = '^[0-9]+$';
            inputMode = 'numeric';
        } else {
            inputMode = 'tel';
        }
    }
    
    const patternAttr = pattern ? `pattern="${pattern}"` : '';
    const inputModeAttr = inputMode ? `inputmode="${inputMode}"` : '';
    const stepAttr = step ? `step="${step}"` : '';
    const minAttr = min ? `min="${min}"` : '';
    const maxAttr = max ? `max="${max}"` : '';
    
    return `
        <label for="${field.id}">
            ${field.label}
            ${field.required ? '<span class="required">*</span>' : ''}
        </label>
        <input type="${inputType}" 
               id="${field.id}" 
               name="${field.id}"
               placeholder="${placeholder}"
               ${patternAttr}
               ${inputModeAttr}
               ${stepAttr}
               ${minAttr}
               ${maxAttr}
               ${requiredAttr}>
    `;
}

function renderInputField(field) {
    // Use the same function for both preview and export
    return renderInputFieldHTML(field);
}

function renderTextareaField(field) {
    const requiredAttr = field.required ? 'required' : '';
    const heightStyle = field.height ? `style="height: ${field.height}px;"` : '';
    return `
        <label for="${field.id}">
            ${field.label}
            ${field.required ? '<span class="required">*</span>' : ''}
        </label>
        <textarea id="${field.id}" 
                  name="${field.id}"
                  rows="${field.rows || 4}"
                  placeholder="${field.placeholder || ''}"
                  ${heightStyle}
                  ${requiredAttr}></textarea>
    `;
}

function renderSelectField(field) {
    let options = field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
    const requiredAttr = field.required ? 'required' : '';
    return `
        <label for="${field.id}">
            ${field.label}
            ${field.required ? '<span class="required">*</span>' : ''}
        </label>
        <select id="${field.id}" name="${field.id}" ${requiredAttr}>
            <option value="">-- Select --</option>
            ${options}
        </select>
    `;
}

function renderRadioGroup(field) {
    // For radio groups, only the first radio needs 'required' attribute
    // HTML5 validation will ensure at least one is selected
    let radios = field.options.map((opt, index) => {
        const id = `${field.id}_${index}`;
        const requiredAttr = (field.required && index === 0) ? 'required' : '';
        return `
            <div class="radio-item">
                <input type="radio" id="${id}" name="${field.name || field.id}" value="${opt}" ${requiredAttr}>
                <label for="${id}">${opt}</label>
            </div>
        `;
    }).join('');
    
    return `
        <label>
            ${field.label}
            ${field.required ? '<span class="required">*</span>' : ''}
        </label>
        <div class="radio-group" data-field-id="${field.id}" data-required="${field.required || false}">
            ${radios}
        </div>
    `;
}

function renderCheckboxGroup(field) {
    // For checkbox groups, we don't use HTML5 'required' on individual checkboxes
    // Instead, we'll use custom validation to check if at least one is selected
    let checkboxes = field.options.map((opt, index) => {
        const id = `${field.id}_${index}`;
        return `
            <div class="checkbox-item">
                <input type="checkbox" id="${id}" name="${field.name || field.id}[]" value="${opt}" class="checkbox-group-input" data-group-id="${field.id}">
                <label for="${id}">${opt}</label>
            </div>
        `;
    }).join('');
    
    return `
        <label>
            ${field.label}
            ${field.required ? '<span class="required">*</span>' : ''}
        </label>
        <div class="checkbox-group" data-field-id="${field.id}" data-required="${field.required || false}">
            ${checkboxes}
        </div>
    `;
}

function renderImageField(field) {
    return `
        <label for="${field.id}">
            ${field.label}
            ${field.required ? '<span class="required">*</span>' : ''}
        </label>
        ${field.src ? `<img src="${field.src}" alt="${field.alt || ''}" style="max-width: 100%; margin-top: 8px;">` : '<p style="color: #999; font-style: italic;">No image</p>'}
    `;
}

function setupFieldClickHandlers() {
    document.querySelectorAll('[data-field-id]').forEach(element => {
        element.addEventListener('click', function(e) {
            if (e.target.closest('.field-actions')) return;
            
            const fieldId = this.dataset.fieldId;
            const columnWrapper = this.closest('.column-wrapper');
            const rowWrapper = this.closest('.row-wrapper');
            const sectionWrapper = this.closest('.section-wrapper');
            
            if (!columnWrapper || !rowWrapper || !sectionWrapper) return;
            
            const sectionId = sectionWrapper.dataset.sectionId;
            const rowId = rowWrapper.dataset.rowId;
            const columnId = columnWrapper.dataset.columnId;
            
            const section = currentForm.sections.find(s => s.id === sectionId);
            if (section) {
                const row = section.rows.find(r => r.id === rowId);
                if (row) {
                    const column = row.columns.find(c => c.id === columnId);
                    if (column) {
                        const field = column.fields.find(f => f.id === fieldId);
                        if (field) {
                            selectField(field, sectionId, rowId, columnId);
                        }
                    }
                }
            }
        });
    });
}

function moveFieldInColumn(fieldId, rowId, columnId, direction) {
    const section = currentForm.sections.find(s => s.rows.some(r => r.id === rowId));
    if (!section) return;

    const row = section.rows.find(r => r.id === rowId);
    if (!row) return;

    const column = row.columns.find(c => c.id === columnId);
    if (!column) return;

    const index = column.fields.findIndex(f => f.id === fieldId);
    if (index === -1) return;

    if (direction === 'up' && index > 0) {
        [column.fields[index], column.fields[index - 1]] = [column.fields[index - 1], column.fields[index]];
    } else if (direction === 'down' && index < column.fields.length - 1) {
        [column.fields[index], column.fields[index + 1]] = [column.fields[index + 1], column.fields[index]];
    }

    column.fields.forEach((f, i) => {
        f.order = i;
    });

    renderForm();
    if (selectedField && selectedField.id === fieldId) {
        selectField(column.fields.find(f => f.id === fieldId), section.id, rowId, columnId);
    }
}

function setupDropZones() {
    // Drop zones are already in the HTML
}

function updateSectionTitle(sectionId, title) {
    const section = currentForm.sections.find(s => s.id === sectionId);
    if (section) {
        section.title = title;
        renderForm();
        if (typeof updateSectionsList === 'function') {
            updateSectionsList();
        }
    }
}

function selectFieldById(fieldId, sectionId, rowId, columnId) {
    const section = currentForm.sections.find(s => s.id === sectionId);
    if (section) {
        const row = section.rows.find(r => r.id === rowId);
        if (row) {
            const column = row.columns.find(c => c.id === columnId);
            if (column) {
                const field = column.fields.find(f => f.id === fieldId);
                if (field) {
                    selectField(field, sectionId, rowId, columnId);
                }
            }
        }
    }
}

function generateFormHTML() {
    // Generate standalone HTML with all scripts and styles
    const formName = currentForm.name || 'form';
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${formName}</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
    <style>
        ${getFormStyles()}
    </style>
</head>
<body>
    <div class="container" id="printContainer">
        ${renderHeader()}
        <div class="form-content">
            <form id="generatedForm">
                ${currentForm.sections.map(s => renderSectionHTML(s)).join('')}
                <div class="form-actions no-print">
                    <button type="button" class="btn btn-reset" onclick="resetForm()">Reset</button>
                    <button type="button" class="btn btn-primary" onclick="saveToPDF()">Save as PDF</button>
                </div>
            </form>
        </div>
    </div>
    
    <!-- Confirmation Modal -->
    <div id="confirmModal" class="modal-overlay" style="display: none;">
        <div class="modal-content">
            <div class="modal-title">Bekreft nullstilling</div>
            <div class="modal-message">Nullstill skjema? Alle data vil gå tapt.</div>
            <div class="modal-buttons">
                <button class="modal-btn modal-btn-cancel" onclick="hideConfirmModal()">Avbryt</button>
                <button class="modal-btn modal-btn-confirm" onclick="confirmReset()">Nullstill</button>
            </div>
        </div>
    </div>
    
    <script>
        ${getFormScripts()}
    </script>
</body>
</html>`;
}

function renderSectionHTML(section) {
    const borderColor = section.borderColor || '#e74c3c';
    let html = `<div class="section">
        <h2 class="section-title" style="border-bottom-color: ${borderColor}; color: ${borderColor};">${section.title}</h2>
    `;
    
    section.rows.sort((a, b) => a.order - b.order).forEach(row => {
        html += renderRowHTML(row);
    });
    
    html += '</div>';
    return html;
}

function renderRowHTML(row) {
    let html = '<div class="form-row" style="display: flex; gap: 10px; margin-bottom: 10px;">';
    
    row.columns.forEach(column => {
        html += '<div class="form-column" style="flex: 1; min-width: 0;">';
        column.fields.sort((a, b) => a.order - b.order).forEach(field => {
            html += renderFieldHTML(field);
        });
        html += '</div>';
    });
    
    html += '</div>';
    return html;
}

function renderFieldHTML(field) {
    const width = field.width ? `width: ${field.width}%;` : '';
    const height = field.height ? `height: ${field.height}px;` : '';
    const style = width || height ? `style="${width}${height}"` : '';
    let html = `<div class="form-group" ${style}>`;
    
    switch(field.type) {
        case 'text':
        case 'email':
        case 'tel':
        case 'date':
            html += renderInputFieldHTML(field);
            break;
        case 'textarea':
            html += renderTextareaField(field);
            break;
        case 'select':
            html += renderSelectField(field);
            break;
        case 'radio-group':
            html += renderRadioGroup(field);
            break;
        case 'checkbox-group':
            html += renderCheckboxGroup(field);
            break;
        case 'image':
            html += renderImageField(field);
            break;
    }
    
    html += '</div>';
    return html;
}

function getFormStyles() {
    return `
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, Helvetica, sans-serif; background-color: #f0f0f0; color: #333; }
        .container { max-width: 850px; margin: 15px auto; background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.12); }
        .header { color: white; padding: 20px 25px; min-height: 70px; display: grid; grid-template-columns: 1fr 1fr 1fr; align-items: center; gap: 25px; border-bottom: 1px solid #e8e8e8; border-radius: 12px 12px 0 0; box-shadow: 0 2px 8px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.1); }
        .header-left { display: flex; justify-content: flex-start; align-items: center; }
        .header-center { display: flex; justify-content: center; align-items: center; flex-direction: column; }
        .header-right { display: flex; justify-content: flex-end; align-items: center; }
        .logo { height: 60px !important; max-width: 200px !important; width: auto !important; object-fit: contain !important; display: block !important; flex-shrink: 0 !important; }
        .logo-placeholder { height: 60px; width: 140px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.4); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 10px; color: white; }
        .header h1 { font-size: 22px; font-weight: 700; margin: 0; color: white; letter-spacing: -0.4px; text-shadow: 0 1px 2px rgba(0,0,0,0.2); line-height: 1.2; }
        .header .subtitle { font-size: 14px; margin-top: 3px; opacity: 0.9; color: white; font-weight: 500; }
        .customer-name { color: white; font-size: 18px; font-weight: 600; text-shadow: 0 1px 2px rgba(0,0,0,0.2); }
        .form-content { padding: 15px; }
        .section { margin-bottom: 15px; padding-bottom: 12px; border-bottom: 1px solid #e0e0e0; }
        .section:last-of-type { border-bottom: none; }
        .section-title { font-size: 14px; font-weight: 600; color: #f06c09; margin-bottom: 10px; padding-bottom: 5px; border-bottom: 2px solid #f06c09; }
        .form-group { margin-bottom: 10px; }
        .form-row { display: flex; gap: 10px; margin-bottom: 10px; }
        .form-column { flex: 1; min-width: 0; }
        label { display: block; margin-bottom: 3px; font-weight: 500; color: #444; font-size: 12px; }
        label .required { color: red; margin-left: 2px; }
        input[type="text"], input[type="email"], input[type="tel"], input[type="date"], input[type="number"], textarea, select { width: 100%; padding: 6px 10px; border: 1px solid #ccc; border-radius: 6px; font-size: 13px; font-family: Arial, Helvetica, sans-serif; line-height: 1.3; transition: all 0.2s ease; }
        input[type="text"], input[type="email"], input[type="tel"], input[type="date"], input[type="number"], select { height: 36px; }
        input[type="number"] { -moz-appearance: textfield; }
        input[type="number"]::-webkit-outer-spin-button, input[type="number"]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        textarea { min-height: 60px; resize: vertical; line-height: 1.4; }
        input:focus, textarea:focus, select:focus { outline: none; border-color: #2196f3; box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.2); }
        input:invalid:not(:focus):not(:placeholder-shown), textarea:invalid:not(:focus):not(:placeholder-shown), select:invalid:not(:focus):not(:placeholder-shown) { border-color: #f44336; }
        input:invalid:focus, textarea:invalid:focus, select:invalid:focus { border-color: #f44336; box-shadow: 0 0 0 2px rgba(244, 67, 54, 0.2); }
        .radio-group, .checkbox-group { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
        .radio-item, .checkbox-item { display: flex; align-items: center; gap: 8px; padding: 4px 10px; border: 1px solid #ccc; border-radius: 6px; background: white; cursor: pointer; transition: all 0.2s ease; min-height: 36px; }
        .radio-item:hover, .checkbox-item:hover { background: #fff3e0; border-color: #f06c09; }
        .radio-item input[type="radio"], .checkbox-item input[type="checkbox"] { margin: 0; width: 18px; height: 18px; cursor: pointer; accent-color: #f06c09; }
        .radio-item label, .checkbox-item label { margin: 0; font-weight: normal; font-size: 13px; cursor: pointer; flex: 1; color: #333; }
        .form-actions { margin-top: 15px; padding-top: 12px; border-top: 1px solid #ddd; display: flex; gap: 10px; justify-content: center; }
        .btn { padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 500; transition: all 0.2s ease; }
        .btn-primary { background: #f06c09; color: white; }
        .btn-primary:hover { background: #b84d07; }
        .btn-reset { background: #f44336; color: white; }
        .btn-reset:hover { background: #d32f2f; }
        @media print { .no-print { display: none !important; } }
        img { max-width: 100%; height: auto; border-radius: 4px; }
        .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1000; }
        .modal-content { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); text-align: center; max-width: 400px; width: 90%; }
        .modal-title { font-size: 18px; font-weight: 600; color: #2c3e50; margin-bottom: 15px; }
        .modal-message { font-size: 14px; color: #666; margin-bottom: 25px; line-height: 1.5; }
        .modal-buttons { display: flex; gap: 12px; justify-content: center; }
        .modal-btn { padding: 10px 20px; border: none; border-radius: 6px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s ease; min-width: 80px; }
        .modal-btn-cancel { background: #f5f5f5; color: #666; border: 1px solid #ddd; }
        .modal-btn-cancel:hover { background: #e9e9e9; border-color: #ccc; }
        .modal-btn-confirm { background: #f44336; color: white; }
        .modal-btn-confirm:hover { background: #d32f2f; }
    `;
}

function getFormScripts() {
    const formName = currentForm.name || 'form';
    return `
        function resetForm() {
            const modal = document.getElementById('confirmModal');
            if (modal) {
                modal.style.display = 'flex';
            } else {
                if (confirm('Reset form? All data will be lost.')) {
                    document.getElementById('generatedForm').reset();
                }
            }
        }
        
        function confirmReset() {
            document.getElementById('generatedForm').reset();
            const modal = document.getElementById('confirmModal');
            if (modal) {
                modal.style.display = 'none';
            }
        }
        
        function hideConfirmModal() {
            const modal = document.getElementById('confirmModal');
            if (modal) {
                modal.style.display = 'none';
            }
        }
        
        // Clear checkbox validation when any checkbox in a group is checked
        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('generatedForm');
            if (form) {
                form.querySelectorAll('.checkbox-group-input').forEach(checkbox => {
                    checkbox.addEventListener('change', function() {
                        const groupId = this.dataset.groupId;
                        const group = form.querySelector('.checkbox-group[data-field-id="' + groupId + '"]');
                        if (group && group.dataset.required === 'true') {
                            const checkboxes = group.querySelectorAll('input[type="checkbox"]');
                            const checked = Array.from(checkboxes).some(cb => cb.checked);
                            if (checked) {
                                checkboxes.forEach(cb => cb.setCustomValidity(''));
                            }
                        }
                    });
                });
            }
        });
        
        function validateForm() {
            const form = document.getElementById('generatedForm');
            
            // Custom validation for checkbox groups
            const checkboxGroups = document.querySelectorAll('.checkbox-group[data-required="true"]');
            for (let group of checkboxGroups) {
                const checkboxes = group.querySelectorAll('input[type="checkbox"]');
                const checked = Array.from(checkboxes).some(cb => cb.checked);
                if (!checked) {
                    const fieldId = group.dataset.fieldId;
                    const firstCheckbox = checkboxes[0];
                    firstCheckbox.setCustomValidity('Please select at least one option');
                    firstCheckbox.reportValidity();
                    return false;
                } else {
                    // Clear any previous custom validity
                    checkboxes.forEach(cb => cb.setCustomValidity(''));
                }
            }
            
            // Standard HTML5 validation
            if (!form.checkValidity()) {
                form.reportValidity();
                return false;
            }
            
            return true;
        }
        
        function saveToPDF() {
            console.log('PDF generation started...');
            
            // Validate form before generating PDF
            if (!validateForm()) {
                console.log('Validation failed - PDF generation stopped');
                return;
            }
            
            console.log('Validation passed - proceeding with PDF generation');
            
            if (typeof window.jspdf === 'undefined' || typeof html2canvas === 'undefined') {
                alert('PDF libraries not loaded. Please refresh and try again.');
                return;
            }
            
            const container = document.getElementById('printContainer');
            const hideElements = document.querySelectorAll('.no-print');
            const displays = [];
            
            hideElements.forEach((el, i) => {
                displays[i] = el.style.display;
                el.style.display = 'none';
            });
            
            // Wait for images to load before generating PDF
            const images = container.querySelectorAll('img');
            const imagePromises = Array.from(images).map(img => {
                if (img.complete) return Promise.resolve();
                return new Promise((resolve, reject) => {
                    img.onload = resolve;
                    img.onerror = resolve; // Continue even if image fails
                    setTimeout(resolve, 2000); // Timeout after 2 seconds
                });
            });
            
            Promise.all(imagePromises).then(() => {
                // Additional wait to ensure images are fully rendered
                return new Promise(resolve => setTimeout(resolve, 100));
            }).then(() => {
                return html2canvas(container, {
                    scale: 2,
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: '#ffffff',
                    logging: false,
                    imageTimeout: 10000,
                    removeContainer: false,
                    onclone: function(clonedDoc, element) {
                        // Ensure logo images are properly sized in cloned document
                        const clonedImages = clonedDoc.querySelectorAll('img.logo');
                        clonedImages.forEach(img => {
                            // Force explicit dimensions
                            if (img.complete && img.naturalWidth > 0) {
                                const aspectRatio = img.naturalWidth / img.naturalHeight;
                                const maxHeight = 60;
                                const calculatedWidth = maxHeight * aspectRatio;
                                const finalWidth = Math.min(calculatedWidth, 200);
                                
                                img.style.height = maxHeight + 'px';
                                img.style.maxWidth = '200px';
                                img.style.width = finalWidth + 'px';
                                img.style.objectFit = 'contain';
                                img.style.display = 'block';
                                img.style.flexShrink = '0';
                                img.style.margin = '0';
                                img.style.padding = '0';
                            } else {
                                // Fallback if image not loaded
                                img.style.height = '60px';
                                img.style.maxWidth = '200px';
                                img.style.width = 'auto';
                                img.style.objectFit = 'contain';
                                img.style.display = 'block';
                                img.style.flexShrink = '0';
                            }
                        });
                    }
                });
            }).then(canvas => {
                hideElements.forEach((el, i) => {
                    el.style.display = displays[i];
                });
                
                const { jsPDF } = window.jspdf;
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pageWidth = 210;
                const pageHeight = 297;
                const margin = 10;
                const contentWidth = pageWidth - (2 * margin);
                const imgWidth = contentWidth;
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                const maxHeight = pageHeight - (2 * margin);
                
                if (imgHeight <= maxHeight) {
                    pdf.addImage(canvas.toDataURL('image/png', 1.0), 'PNG', margin, margin, imgWidth, imgHeight);
                } else {
                    let remainingHeight = imgHeight;
                    let page = 0;
                    while (remainingHeight > 0 && page < 5) {
                        if (page > 0) pdf.addPage();
                        const pageImgHeight = Math.min(remainingHeight, maxHeight);
                        const srcY = (imgHeight - remainingHeight) * canvas.height / imgHeight;
                        const srcHeight = (pageImgHeight * canvas.height) / imgHeight;
                        const tempCanvas = document.createElement('canvas');
                        const ctx = tempCanvas.getContext('2d');
                        tempCanvas.width = canvas.width;
                        tempCanvas.height = srcHeight;
                        ctx.drawImage(canvas, 0, srcY, canvas.width, srcHeight, 0, 0, canvas.width, srcHeight);
                        pdf.addImage(tempCanvas.toDataURL('image/png', 1.0), 'PNG', margin, margin, imgWidth, pageImgHeight);
                        remainingHeight -= pageImgHeight;
                        page++;
                    }
                }
                
                pdf.save('${formName.replace(/\s+/g, '-').toLowerCase()}.pdf');
            }).catch(error => {
                hideElements.forEach((el, i) => {
                    el.style.display = displays[i];
                });
                console.error('PDF Error:', error);
                alert('Error generating PDF. Please try again.');
            });
        }
    `;
}


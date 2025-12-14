let currentForm = {
    id: generateId(),
    name: 'Untitled Form',
    createdAt: new Date().toISOString(),
    header: {
        logo: '',
        title: 'Form Title',
        subtitle: 'Subtitle',
        rightSection: 'Company Name',
        backgroundColor: '#f06c09'
    },
    sections: [],
    styles: {
        primaryColor: '#f06c09',
        fontFamily: 'Arial',
        borderRadius: '6px'
    }
};

let selectedField = null;
let selectedRow = null;
let selectedColumn = null;
let fieldCounter = 0;
let rowCounter = 0;
let columnCounter = 0;

function generateId() {
    return 'field-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function newForm() {
    if (confirm('Create a new form? Unsaved changes will be lost.')) {
        currentForm = {
            id: generateId(),
            name: 'Untitled Form',
            createdAt: new Date().toISOString(),
            header: {
                logo: '',
                title: 'Form Title',
                subtitle: 'Subtitle',
                rightSection: 'Company Name',
                backgroundColor: '#f06c09'
            },
            sections: [],
            styles: {
                primaryColor: '#f06c09',
                fontFamily: 'Arial',
                borderRadius: '6px'
            }
        };
        selectedField = null;
        fieldCounter = 0;
        document.getElementById('formName').value = '';
        renderForm();
        updatePropertiesPanel();
    }
}

function configureHeader() {
    const header = currentForm.header;
    document.getElementById('headerTitle').value = header.title;
    document.getElementById('headerSubtitle').value = header.subtitle;
    document.getElementById('headerRight').value = header.rightSection;
    document.getElementById('headerBgColor').value = header.backgroundColor;
    document.getElementById('logoBase64').value = header.logo;
    document.getElementById('headerModal').style.display = 'block';
}

function closeHeaderModal() {
    document.getElementById('headerModal').style.display = 'none';
}

function handleLogoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('logoBase64').value = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function applyHeaderConfig() {
    currentForm.header.title = document.getElementById('headerTitle').value;
    currentForm.header.subtitle = document.getElementById('headerSubtitle').value;
    currentForm.header.rightSection = document.getElementById('headerRight').value;
    currentForm.header.backgroundColor = document.getElementById('headerBgColor').value;
    currentForm.header.logo = document.getElementById('logoBase64').value;
    renderForm();
    closeHeaderModal();
}

function setLayout(columns) {
    // This is now handled per-row, not globally
    if (selectedRow) {
        const section = currentForm.sections.find(s => s.id === selectedRow.sectionId);
        if (section) {
            const row = section.rows.find(r => r.id === selectedRow.id);
            if (row) {
                // Adjust columns in row
                const currentCols = row.columns.length;
                if (columns > currentCols) {
                    // Add columns
                    for (let i = currentCols; i < columns; i++) {
                        row.columns.push({
                            id: generateId(),
                            width: `${100 / columns}%`,
                            fields: []
                        });
                    }
                } else if (columns < currentCols) {
                    // Remove columns (move fields to remaining columns)
                    const fieldsToMove = [];
                    for (let i = columns; i < currentCols; i++) {
                        fieldsToMove.push(...row.columns[i].fields);
                    }
                    row.columns = row.columns.slice(0, columns);
                    // Redistribute fields
                    row.columns.forEach(col => {
                        if (fieldsToMove.length > 0) {
                            col.fields.push(fieldsToMove.shift());
                        }
                    });
                    // Update column widths
                    row.columns.forEach(col => {
                        col.width = `${100 / columns}%`;
                    });
                } else {
                    // Update column widths
                    row.columns.forEach(col => {
                        col.width = `${100 / columns}%`;
                    });
                }
                renderForm();
            }
        }
    }
}

function addSection() {
    const section = {
        id: generateId(),
        title: `Section ${currentForm.sections.length + 1}`,
        backgroundColor: '#ffffff',
        order: currentForm.sections.length,
        rows: []
    };
    currentForm.sections.push(section);
    // Add initial row
    addRow(section.id);
    renderForm();
    updateSectionsList();
}

function deleteSection(sectionId) {
    if (confirm('Delete this section? All fields will be removed.')) {
        currentForm.sections = currentForm.sections.filter(s => s.id !== sectionId);
        renderForm();
        updatePropertiesPanel();
        updateSectionsList();
    }
}

function addRow(sectionId, insertAfter = null) {
    if (!sectionId) {
        if (currentForm.sections.length === 0) {
            addSection();
            sectionId = currentForm.sections[0].id;
        } else {
            sectionId = currentForm.sections[currentForm.sections.length - 1].id;
        }
    }

    const section = currentForm.sections.find(s => s.id === sectionId);
    if (!section) return;

    rowCounter++;
    const row = {
        id: generateId(),
        columns: [],
        order: section.rows.length,
        sectionId: sectionId
    };

    // Create default 2 columns
    for (let i = 0; i < 2; i++) {
        row.columns.push({
            id: generateId(),
            width: '50%',
            fields: []
        });
    }

    if (insertAfter) {
        const afterIndex = section.rows.findIndex(r => r.id === insertAfter);
        if (afterIndex >= 0) {
            section.rows.splice(afterIndex + 1, 0, row);
        } else {
            section.rows.push(row);
        }
    } else {
        section.rows.push(row);
    }

    // Reorder rows
    section.rows.forEach((r, index) => {
        r.order = index;
    });

    renderForm();
    return row;
}

function addColumn(rowId) {
    const section = currentForm.sections.find(s => s.rows.some(r => r.id === rowId));
    if (!section) return;

    const row = section.rows.find(r => r.id === rowId);
    if (!row) return;

    columnCounter++;
    const column = {
        id: generateId(),
        width: `${100 / (row.columns.length + 1)}%`,
        fields: []
    };

    row.columns.push(column);
    
    // Redistribute widths
    const newWidth = `${100 / row.columns.length}%`;
    row.columns.forEach(col => {
        col.width = newWidth;
    });

    renderForm();
    return column;
}

function deleteColumn(rowId, columnId) {
    const section = currentForm.sections.find(s => s.rows.some(r => r.id === rowId));
    if (!section) return;

    const row = section.rows.find(r => r.id === rowId);
    if (!row || row.columns.length <= 1) {
        alert('A row must have at least one column.');
        return;
    }

    const columnIndex = row.columns.findIndex(c => c.id === columnId);
    if (columnIndex === -1) return;

    // Move fields to first column
    const fieldsToMove = row.columns[columnIndex].fields;
    row.columns[0].fields.push(...fieldsToMove);

    // Remove column
    row.columns.splice(columnIndex, 1);

    // Redistribute widths
    const newWidth = `${100 / row.columns.length}%`;
    row.columns.forEach(col => {
        col.width = newWidth;
    });

    renderForm();
}

function addField(type, rowId, columnId) {
    if (!rowId) {
        // Find or create section and row
        let sectionId;
        if (currentForm.sections.length === 0) {
            addSection();
            sectionId = currentForm.sections[0].id;
        } else {
            sectionId = currentForm.sections[currentForm.sections.length - 1].id;
        }
        const section = currentForm.sections.find(s => s.id === sectionId);
        if (section.rows.length === 0) {
            addRow(sectionId);
        }
        rowId = section.rows[section.rows.length - 1].id;
    }

    const section = currentForm.sections.find(s => s.rows.some(r => r.id === rowId));
    if (!section) return;

    const row = section.rows.find(r => r.id === rowId);
    if (!row) return;

    if (!columnId) {
        // Add to first column
        columnId = row.columns[0].id;
    }

    const column = row.columns.find(c => c.id === columnId);
    if (!column) return;

    const field = createField(type);
    field.order = column.fields.length;
    column.fields.push(field);
    renderForm();
    selectField(field, section.id, rowId, columnId);
}

function createField(type) {
    fieldCounter++;
    const baseField = {
        id: generateId(),
        type: type,
        label: `${type} Field ${fieldCounter}`,
        required: false,
        placeholder: '',
        order: 0
    };

    switch(type) {
        case 'text':
        case 'email':
        case 'tel':
        case 'date':
            return baseField;
        case 'textarea':
            return { ...baseField, rows: 4 };
        case 'select':
            return { ...baseField, options: ['Option 1', 'Option 2'] };
        case 'radio-group':
            return { ...baseField, options: ['Option 1', 'Option 2'], name: `radio_${fieldCounter}` };
        case 'checkbox-group':
            return { ...baseField, options: ['Option 1', 'Option 2'], name: `checkbox_${fieldCounter}` };
        case 'image':
            return { ...baseField, src: '', alt: 'Image' };
        default:
            return baseField;
    }
}

function deleteField(fieldId, sectionId, rowId, columnId) {
    const section = currentForm.sections.find(s => s.id === sectionId);
    if (!section) return;

    const row = section.rows.find(r => r.id === rowId);
    if (!row) return;

    const column = row.columns.find(c => c.id === columnId);
    if (!column) return;

    column.fields = column.fields.filter(f => f.id !== fieldId);
    renderForm();
    updatePropertiesPanel();
}

function deleteRow(sectionId, rowId) {
    const section = currentForm.sections.find(s => s.id === sectionId);
    if (!section) return;

    section.rows = section.rows.filter(r => r.id !== rowId);
    
    // Reorder rows
    section.rows.forEach((r, index) => {
        r.order = index;
    });

    renderForm();
    updatePropertiesPanel();
}

function selectField(field, sectionId, rowId, columnId) {
    selectedField = { ...field, sectionId, rowId, columnId };
    selectedRow = rowId ? { id: rowId, sectionId } : null;
    selectedColumn = columnId ? { id: columnId, rowId } : null;
    updatePropertiesPanel();
    
    // Highlight selected field in preview
    const fieldElement = document.querySelector(`[data-field-id="${field.id}"]`);
    if (fieldElement) {
        document.querySelectorAll('.field-wrapper').forEach(el => el.classList.remove('selected'));
        fieldElement.closest('.field-wrapper').classList.add('selected');
    }
}

function selectRow(rowId, sectionId) {
    selectedRow = { id: rowId, sectionId };
    selectedField = null;
    selectedColumn = null;
    updatePropertiesPanel();
    
    // Highlight selected row
    const rowElement = document.querySelector(`[data-row-id="${rowId}"]`);
    if (rowElement) {
        document.querySelectorAll('.row-wrapper').forEach(el => el.classList.remove('selected'));
        rowElement.classList.add('selected');
    }
}

function updatePropertiesPanel() {
    const panel = document.getElementById('fieldProperties');
    
    // Check if section is selected
    const sectionElement = document.querySelector('.section-wrapper.selected');
    if (sectionElement && !selectedField && !selectedRow) {
        const sectionId = sectionElement.dataset.sectionId;
        const section = currentForm.sections.find(s => s.id === sectionId);
        if (section) {
            let html = `
                <h4>Section Properties</h4>
                <div class="form-group">
                    <label>Section Title</label>
                    <input type="text" id="propSectionTitle" value="${escapeHtml(section.title)}" onchange="updateSectionProperty('${sectionId}', 'title', this.value)">
                </div>
                <div class="form-group">
                    <label>Border Color</label>
                    <input type="color" id="propSectionBorderColor" value="${section.borderColor || '#e74c3c'}" onchange="updateSectionProperty('${sectionId}', 'borderColor', this.value)">
                </div>
                <div class="form-group">
                    <button class="btn btn-small btn-danger" onclick="deleteSection('${sectionId}')">Delete Section</button>
                </div>
            `;
            panel.innerHTML = html;
            return;
        }
    }
    
    if (selectedRow && !selectedField) {
        // Show row properties
        const section = currentForm.sections.find(s => s.id === selectedRow.sectionId);
        const row = section ? section.rows.find(r => r.id === selectedRow.id) : null;
        
        if (row) {
            let html = `
                <h4>Row Properties</h4>
                <div class="form-group">
                    <label>Number of Columns</label>
                    <select id="propRowColumns" onchange="updateRowColumns(${row.columns.length}, parseInt(this.value))">
                        <option value="1" ${row.columns.length === 1 ? 'selected' : ''}>1 Column</option>
                        <option value="2" ${row.columns.length === 2 ? 'selected' : ''}>2 Columns</option>
                        <option value="3" ${row.columns.length === 3 ? 'selected' : ''}>3 Columns</option>
                        <option value="4" ${row.columns.length === 4 ? 'selected' : ''}>4 Columns</option>
                    </select>
                </div>
                <div class="form-group">
                    <button class="btn btn-small btn-primary" onclick="addColumn('${row.id}')">Add Column</button>
                    <button class="btn btn-small btn-danger" onclick="deleteRow('${selectedRow.sectionId}', '${row.id}')">Delete Row</button>
                </div>
            `;
            panel.innerHTML = html;
        }
        return;
    }
    
    if (!selectedField) {
        panel.innerHTML = '<p class="placeholder-text">Select a field, row, or section to edit properties</p>';
        return;
    }

    const field = selectedField;
    let html = `
        <div class="form-group">
            <label>Field Type</label>
            <input type="text" value="${field.type}" disabled>
        </div>
        <div class="form-group">
            <label>Label</label>
            <input type="text" id="propLabel" value="${escapeHtml(field.label)}" onchange="updateFieldProperty('label', this.value)">
        </div>
        <div class="form-group">
            <label class="checkbox-group">
                <input type="checkbox" id="propRequired" ${field.required ? 'checked' : ''} onchange="updateFieldProperty('required', this.checked)">
                Required
            </label>
        </div>
        <div class="form-group">
            <label>Placeholder</label>
            <input type="text" id="propPlaceholder" value="${escapeHtml(field.placeholder || '')}" onchange="updateFieldProperty('placeholder', this.value)">
        </div>
    `;

    // Validation options for text fields
    if (field.type === 'text') {
        html += `
            <div class="form-group">
                <label>Input Type / Validation</label>
                <select id="propInputType" onchange="updateFieldProperty('inputType', this.value)">
                    <option value="text" ${field.inputType === 'text' || !field.inputType ? 'selected' : ''}>Text (Any)</option>
                    <option value="alphabetic" ${field.inputType === 'alphabetic' ? 'selected' : ''}>Alphabetic Only</option>
                    <option value="number" ${field.inputType === 'number' ? 'selected' : ''}>Number Only</option>
                    <option value="alphanumeric" ${field.inputType === 'alphanumeric' ? 'selected' : ''}>Alphanumeric</option>
                </select>
            </div>
        `;
    }

    // Email validation pattern - always strict
    if (field.type === 'email') {
        html += `
            <div class="form-group">
                <label>Email Validation</label>
                <select id="propEmailPattern" onchange="updateFieldProperty('emailPattern', this.value)">
                    <option value="strict" ${field.emailPattern === 'strict' || !field.emailPattern ? 'selected' : ''}>Strict Validation</option>
                </select>
                <small style="color: #6c757d; font-size: 11px; display: block; margin-top: 4px;">Email format: user@domain.com</small>
            </div>
        `;
    }

    // Phone validation pattern
    if (field.type === 'tel') {
        html += `
            <div class="form-group">
                <label>Phone Format</label>
                <select id="propPhonePattern" onchange="updateFieldProperty('phonePattern', this.value)">
                    <option value="any" ${field.phonePattern === 'any' || !field.phonePattern ? 'selected' : ''}>Any Format</option>
                    <option value="us" ${field.phonePattern === 'us' ? 'selected' : ''}>US Format (123-456-7890)</option>
                    <option value="international" ${field.phonePattern === 'international' ? 'selected' : ''}>International (+1234567890)</option>
                    <option value="digits" ${field.phonePattern === 'digits' ? 'selected' : ''}>Digits Only</option>
                </select>
            </div>
        `;
    }

    html += `
        <div class="form-group">
            <label>Width (%)</label>
            <input type="number" id="propWidth" value="${field.width || 100}" min="1" max="100" onchange="updateFieldProperty('width', parseInt(this.value))">
        </div>
        <div class="form-group">
            <label>Height (px) - for textarea/image</label>
            <input type="number" id="propHeight" value="${field.height || ''}" min="1" onchange="updateFieldProperty('height', parseInt(this.value))">
        </div>
    `;

    // Type-specific properties
    if (field.type === 'textarea') {
        html += `
            <div class="form-group">
                <label>Rows</label>
                <input type="number" id="propRows" value="${field.rows || 4}" min="2" max="20" onchange="updateFieldProperty('rows', parseInt(this.value))">
            </div>
        `;
    }

    if (field.type === 'select' || field.type === 'radio-group' || field.type === 'checkbox-group') {
        html += `
            <div class="form-group">
                <label>Options (one per line)</label>
                <textarea id="propOptions" rows="5" onchange="updateFieldOptions(this.value)">${field.options.join('\n')}</textarea>
            </div>
        `;
    }

    if (field.type === 'image') {
        html += `
            <div class="form-group">
                <label>Image URL or Base64</label>
                <textarea id="propImageSrc" rows="3" onchange="updateFieldProperty('src', this.value)">${escapeHtml(field.src || '')}</textarea>
            </div>
            <div class="form-group">
                <label>Alt Text</label>
                <input type="text" id="propImageAlt" value="${escapeHtml(field.alt || '')}" onchange="updateFieldProperty('alt', this.value)">
            </div>
        `;
    }

    html += `
        <div class="form-group">
            <button class="btn btn-danger" onclick="deleteField('${field.id}', '${field.sectionId}', '${field.rowId}', '${field.columnId}')">Delete Field</button>
        </div>
    `;

    panel.innerHTML = html;
}

function updateRowColumns(currentCols, newCols) {
    if (!selectedRow) return;
    
    const section = currentForm.sections.find(s => s.id === selectedRow.sectionId);
    if (!section) return;

    const row = section.rows.find(r => r.id === selectedRow.id);
    if (!row) return;

    if (newCols > currentCols) {
        // Add columns
        for (let i = currentCols; i < newCols; i++) {
            row.columns.push({
                id: generateId(),
                width: `${100 / newCols}%`,
                fields: []
            });
        }
    } else if (newCols < currentCols) {
        // Remove columns (move fields to remaining columns)
        const fieldsToMove = [];
        for (let i = newCols; i < currentCols; i++) {
            fieldsToMove.push(...row.columns[i].fields);
        }
        row.columns = row.columns.slice(0, newCols);
        // Redistribute fields
        let colIndex = 0;
        fieldsToMove.forEach(field => {
            row.columns[colIndex % row.columns.length].fields.push(field);
            colIndex++;
        });
    }
    
    // Update column widths
    row.columns.forEach(col => {
        col.width = `${100 / row.columns.length}%`;
    });

    renderForm();
    selectRow(row.id, section.id);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateFieldProperty(property, value) {
    if (!selectedField) return;
    
    const section = currentForm.sections.find(s => s.id === selectedField.sectionId);
    if (!section) return;

    const row = section.rows.find(r => r.id === selectedField.rowId);
    if (!row) return;

    const column = row.columns.find(c => c.id === selectedField.columnId);
    if (!column) return;

    const field = column.fields.find(f => f.id === selectedField.id);
    if (field) {
        field[property] = value;
        selectedField[property] = value;
        renderForm();
        selectField(field, selectedField.sectionId, selectedField.rowId, selectedField.columnId);
    }
}

function updateFieldOptions(optionsText) {
    if (!selectedField) return;
    const options = optionsText.split('\n').filter(opt => opt.trim() !== '');
    updateFieldProperty('options', options);
}

function updateSectionProperty(sectionId, property, value) {
    const section = currentForm.sections.find(s => s.id === sectionId);
    if (section) {
        section[property] = value;
        renderForm();
        // Re-select section if it was selected
        const sectionElement = document.querySelector(`[data-section-id="${sectionId}"]`);
        if (sectionElement) {
            sectionElement.classList.add('selected');
        }
    }
}

function selectSection(sectionId) {
    document.querySelectorAll('.section-wrapper').forEach(el => el.classList.remove('selected'));
    const sectionElement = document.querySelector(`[data-section-id="${sectionId}"]`);
    if (sectionElement) {
        sectionElement.classList.add('selected');
        selectedField = null;
        selectedRow = null;
        updatePropertiesPanel();
    }
}

function exportForm() {
    const formName = document.getElementById('formName').value || 'form';
    currentForm.name = formName;
    
    const html = generateFormHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formName.replace(/\s+/g, '-').toLowerCase()}.html`;
    a.click();
    URL.revokeObjectURL(url);
}

// Make functions globally accessible
window.createField = createField;
window.addRow = addRow;
window.addColumn = addColumn;
window.deleteColumn = deleteColumn;
window.addField = addField;
window.deleteField = deleteField;
window.deleteRow = deleteRow;
window.selectField = selectField;
window.selectRow = selectRow;
window.updateFieldProperty = updateFieldProperty;
window.updateFieldOptions = updateFieldOptions;
window.updateRowColumns = updateRowColumns;
// Dropdown system
function toggleDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId).parentElement;
    const allDropdowns = document.querySelectorAll('.dropdown');
    
    allDropdowns.forEach(d => {
        if (d !== dropdown) {
            d.classList.remove('active');
        }
    });
    
    dropdown.classList.toggle('active');
}

function closeDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId).parentElement;
    dropdown.classList.remove('active');
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
    }
});

function scrollToSection(sectionId) {
    const sectionElement = document.querySelector(`[data-section-id="${sectionId}"]`);
    if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        sectionElement.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            sectionElement.style.animation = '';
        }, 500);
    }
}

function updateSectionsList() {
    const sectionsList = document.getElementById('sectionsList');
    if (!sectionsList) return;
    
    if (currentForm.sections.length === 0) {
        sectionsList.innerHTML = '<p class="empty-state-compact">No sections yet</p>';
        return;
    }
    
    let html = '';
    currentForm.sections.forEach((section, index) => {
        html += `
            <div class="section-list-item-compact" onclick="scrollToSection('${section.id}')">
                <div class="section-list-info-compact">
                    <strong>${section.title}</strong>
                    <span class="section-list-meta-compact">${section.rows.length} row(s)</span>
                </div>
                <button class="btn-icon-small" onclick="event.stopPropagation(); deleteSection('${section.id}')" title="Delete Section">🗑️</button>
            </div>
        `;
    });
    
    sectionsList.innerHTML = html;
}

window.updateSectionsList = updateSectionsList;
window.scrollToSection = scrollToSection;
window.toggleDropdown = toggleDropdown;
window.closeDropdown = closeDropdown;
window.updateSectionProperty = updateSectionProperty;
window.selectSection = selectSection;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeDragAndDrop();
    
    // Add initial section
    if (currentForm.sections.length === 0) {
        addSection();
    }
    
    renderForm();
    updateSectionsList();
});


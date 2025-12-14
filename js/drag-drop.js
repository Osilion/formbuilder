function initializeDragAndDrop() {
    // Field palette drag
    const fieldItems = document.querySelectorAll('.field-item');
    fieldItems.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
    });

    // Drop zones
    document.addEventListener('dragover', handleDragOver);
    document.addEventListener('drop', handleDrop);
    document.addEventListener('dragend', handleDragEnd);

    // Field reordering
    setupFieldReordering();
}

let draggedElement = null;
let draggedField = null;

function handleDragStart(e) {
    draggedElement = e.target;
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', e.target.dataset.type);
}

function handleDragOver(e) {
    if (e.target.closest('.form-preview') || e.target.closest('.section-wrapper') || e.target.closest('.drop-zone')) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        
        const dropZone = e.target.closest('.drop-zone') || findDropZone(e.target);
        if (dropZone) {
            dropZone.classList.add('active');
        }
    }
}

function handleDrop(e) {
    e.preventDefault();
    
    const dropZone = e.target.closest('.drop-zone') || findDropZone(e.target);
    const fieldType = e.dataTransfer.getData('text/plain');
    
    if (fieldType && dropZone) {
        const dropType = dropZone.dataset.dropType;
        
        if (dropType === 'row') {
            // Adding a new row
            const sectionId = dropZone.dataset.sectionId;
            const insertAfter = dropZone.dataset.insertAfter;
            if (sectionId) {
                addRowAtPosition(sectionId, insertAfter);
            }
        } else if (dropType === 'field') {
            // Adding a field to a column
            const rowId = dropZone.dataset.rowId;
            const columnId = dropZone.dataset.columnId;
            const insertAfter = dropZone.dataset.insertAfter;
            
            if (rowId && columnId) {
                addFieldAtPosition(fieldType, rowId, columnId, insertAfter);
            }
        }
    }
    
    // Clear drop zones
    document.querySelectorAll('.drop-zone').forEach(zone => {
        zone.classList.remove('active');
    });
}

function handleDragEnd(e) {
    document.querySelectorAll('.drop-zone').forEach(zone => {
        zone.classList.remove('active');
    });
    draggedElement = null;
    draggedField = null;
}

function findDropZone(element) {
    let current = element;
    while (current && current !== document.body) {
        if (current.classList && current.classList.contains('drop-zone')) {
            return current;
        }
        current = current.parentElement;
    }
    return null;
}

function addRowAtPosition(sectionId, insertAfter) {
    const section = currentForm.sections.find(s => s.id === sectionId);
    if (!section) return;

    const row = addRow(sectionId, insertAfter);
    if (row) {
        renderForm();
        selectRow(row.id, sectionId);
    }
}

function addFieldAtPosition(type, rowId, columnId, insertAfter) {
    const section = currentForm.sections.find(s => s.rows.some(r => r.id === rowId));
    if (!section) return;

    const row = section.rows.find(r => r.id === rowId);
    if (!row) return;

    const column = row.columns.find(c => c.id === columnId);
    if (!column) return;

    const field = createField(type);

    if (insertAfter) {
        const afterIndex = column.fields.findIndex(f => f.id === insertAfter);
        if (afterIndex >= 0) {
            column.fields.splice(afterIndex + 1, 0, field);
        } else {
            column.fields.push(field);
        }
    } else {
        column.fields.push(field);
    }

    // Reorder fields
    column.fields.forEach((f, index) => {
        f.order = index;
    });

    renderForm();
    selectField(field, section.id, rowId, columnId);
}

function setupFieldReordering() {
    // This will be called after rendering to setup field drag handles
}

// moveFieldInColumn is now in form-renderer.js


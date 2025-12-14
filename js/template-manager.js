function saveTemplate() {
    const formName = document.getElementById('formName').value || 'Untitled Form';
    currentForm.name = formName;
    currentForm.updatedAt = new Date().toISOString();
    
    const templates = getTemplates();
    const existingIndex = templates.findIndex(t => t.id === currentForm.id);
    
    if (existingIndex >= 0) {
        templates[existingIndex] = currentForm;
    } else {
        templates.push(currentForm);
    }
    
    localStorage.setItem('formTemplates', JSON.stringify(templates));
    alert('Template saved successfully!');
}

function loadTemplate() {
    const templates = getTemplates();
    if (templates.length === 0) {
        alert('No saved templates found.');
        return;
    }
    
    const select = document.getElementById('templateSelect');
    select.innerHTML = '<option value="">-- Select Template --</option>';
    templates.forEach(template => {
        const option = document.createElement('option');
        option.value = template.id;
        option.textContent = `${template.name} (${new Date(template.createdAt).toLocaleDateString()})`;
        select.appendChild(option);
    });
    
    document.getElementById('loadModal').style.display = 'block';
}

function loadSelectedTemplate() {
    const templateId = document.getElementById('templateSelect').value;
    if (!templateId) {
        alert('Please select a template.');
        return;
    }
    
    const templates = getTemplates();
    const template = templates.find(t => t.id === templateId);
    
    if (template) {
        currentForm = JSON.parse(JSON.stringify(template));
        document.getElementById('formName').value = currentForm.name;
        renderForm();
        updatePropertiesPanel();
        closeLoadModal();
    }
}

function loadFromFile(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const template = JSON.parse(e.target.result);
                currentForm = template;
                document.getElementById('formName').value = currentForm.name;
                renderForm();
                updatePropertiesPanel();
                closeLoadModal();
            } catch (error) {
                alert('Error loading template: ' + error.message);
            }
        };
        reader.readAsText(file);
    }
}

function showTemplates() {
    const templates = getTemplates();
    const list = document.getElementById('templatesList');
    
    if (templates.length === 0) {
        list.innerHTML = '<p class="placeholder-text">No templates saved yet.</p>';
    } else {
        list.innerHTML = templates.map(template => `
            <div class="template-item">
                <div class="template-info">
                    <div class="template-name">${template.name}</div>
                    <div class="template-date">Created: ${new Date(template.createdAt).toLocaleString()}</div>
                </div>
                <div class="template-actions">
                    <button class="btn btn-small btn-primary" onclick="loadTemplateById('${template.id}')">Load</button>
                    <button class="btn btn-small btn-secondary" onclick="exportTemplate('${template.id}')">Export</button>
                    <button class="btn btn-small btn-danger" onclick="deleteTemplate('${template.id}')">Delete</button>
                </div>
            </div>
        `).join('');
    }
    
    document.getElementById('templatesModal').style.display = 'block';
}

function loadTemplateById(templateId) {
    const templates = getTemplates();
    const template = templates.find(t => t.id === templateId);
    
    if (template) {
        currentForm = JSON.parse(JSON.stringify(template));
        document.getElementById('formName').value = currentForm.name;
        renderForm();
        updatePropertiesPanel();
        closeTemplatesModal();
    }
}

function deleteTemplate(templateId) {
    if (confirm('Delete this template?')) {
        const templates = getTemplates();
        const filtered = templates.filter(t => t.id !== templateId);
        localStorage.setItem('formTemplates', JSON.stringify(filtered));
        showTemplates();
    }
}

function exportTemplate(templateId) {
    const templates = getTemplates();
    const template = templates.find(t => t.id === templateId);
    
    if (template) {
        const json = JSON.stringify(template, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

function getTemplates() {
    const stored = localStorage.getItem('formTemplates');
    return stored ? JSON.parse(stored) : [];
}

function closeTemplatesModal() {
    document.getElementById('templatesModal').style.display = 'none';
}

function closeLoadModal() {
    document.getElementById('loadModal').style.display = 'none';
}


# Form Builder

A lightweight, modern form builder for creating forms similar to your existing satema-container, satema-generator, and witron forms.

## Features

- **Drag & Drop Interface**: Drag fields from the palette to add them to your form
- **Header Configuration**: Customize logo (base64), title, subtitle, and right section
- **Multiple Field Types**: Text, Email, Phone, Date, Textarea, Select, Radio Groups, Checkbox Groups, Images
- **Layout Options**: 1, 2, 3, or 4 column layouts
- **Field Properties**: Edit label, required status, placeholder, and column span
- **Section Management**: Add and delete sections
- **Field Reordering**: Move fields up/down or drag to reorder
- **Template System**: Save, load, and delete form templates (stored in browser localStorage)
- **Export**: Export forms as standalone HTML files with PDF functionality
- **Color Customization**: Customize header and section background colors

## Usage

1. Open `index.html` in your web browser
2. Click "Configure Header" to set up the form header (logo, title, subtitle)
3. Drag fields from the left palette into the form preview
4. Click on any field to edit its properties in the right panel
5. Use layout buttons to set column spans for fields
6. Click "Add Section" to create new sections
7. Save your form as a template using "Save Template"
8. Export as HTML using "Export HTML"

## File Structure

```
form-builder/
├── index.html              # Main builder interface
├── css/
│   ├── builder.css        # Builder styles
│   └── form-preview.css   # Preview styles
└── js/
    ├── form-builder.js     # Main builder logic
    ├── field-types.js      # Field type definitions
    ├── drag-drop.js        # Drag and drop handling
    ├── template-manager.js # Template save/load/delete
    └── form-renderer.js    # Form rendering and export
```

## How to Use

### Creating a Form

1. Start by configuring the header
2. Add sections as needed
3. Drag fields into sections
4. Configure each field's properties
5. Save as template or export as HTML

### Field Types

- **Text Input**: Single-line text field
- **Email**: Email validation
- **Phone**: Phone number field
- **Date**: Date picker
- **Textarea**: Multi-line text
- **Select**: Dropdown menu
- **Radio Group**: Multiple radio buttons (single selection)
- **Checkbox Group**: Multiple checkboxes (multiple selections)
- **Image**: Display image with base64 or URL

### Templates

Templates are saved in browser localStorage. You can:
- Save templates for reuse
- Load existing templates
- Export templates as JSON files
- Import templates from JSON files
- Delete templates

### Export

Exported HTML files include:
- Complete form structure
- PDF generation functionality
- Reset button with confirmation
- All styling and scripts embedded

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 Drag and Drop API
- localStorage
- ES6 JavaScript features

## Notes

- Templates are stored in browser localStorage (browser-specific)
- Logo images should be base64 encoded or use a URL
- Exported forms are standalone and can be used independently


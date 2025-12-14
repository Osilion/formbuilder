// Field type definitions and utilities
const FIELD_TYPES = {
    'text': {
        label: 'Text Input',
        icon: '📝',
        defaultProps: {
            type: 'text',
            placeholder: 'Enter text'
        }
    },
    'email': {
        label: 'Email',
        icon: '✉️',
        defaultProps: {
            type: 'email',
            placeholder: 'email@example.com'
        }
    },
    'tel': {
        label: 'Phone',
        icon: '📞',
        defaultProps: {
            type: 'tel',
            placeholder: '123-456-7890'
        }
    },
    'date': {
        label: 'Date',
        icon: '📅',
        defaultProps: {
            type: 'date'
        }
    },
    'textarea': {
        label: 'Textarea',
        icon: '📄',
        defaultProps: {
            rows: 4,
            placeholder: 'Enter text...'
        }
    },
    'select': {
        label: 'Select',
        icon: '▼',
        defaultProps: {
            options: ['Option 1', 'Option 2']
        }
    },
    'radio-group': {
        label: 'Radio Group',
        icon: '○',
        defaultProps: {
            options: ['Option 1', 'Option 2'],
            name: 'radio_group'
        }
    },
    'checkbox-group': {
        label: 'Checkbox Group',
        icon: '☑',
        defaultProps: {
            options: ['Option 1', 'Option 2'],
            name: 'checkbox_group'
        }
    },
    'image': {
        label: 'Image',
        icon: '🖼️',
        defaultProps: {
            src: '',
            alt: 'Image'
        }
    }
};


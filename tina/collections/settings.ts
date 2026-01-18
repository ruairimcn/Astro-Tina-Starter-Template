import { type Collection } from 'tinacms';

export const SettingsCollection: Collection = {
    name: 'settings',
    label: 'Site Settings',
    path: 'src/content/settings',
    format: 'json',
    ui: {
        global: true,
        allowedActions: {
            create: false,
            delete: false,
        },
    },
    fields: [
        {
            type: 'string',
            name: 'siteName',
            label: 'Site Name',
        },
        {
            type: 'image',
            name: 'logo',
            label: 'Logo',
        },
        {
            type: 'object',
            name: 'navigation',
            label: 'Navigation',
            list: true,
            fields: [
                { type: 'string', name: 'label', label: 'Label' },
                { type: 'string', name: 'link', label: 'Link' },
            ],
        },
        {
            type: 'object',
            name: 'contact',
            label: 'Contact Info',
            fields: [
                { type: 'string', name: 'email', label: 'Email' },
                { type: 'string', name: 'phone', label: 'Phone' },
                { type: 'string', name: 'address', label: 'Address', ui: { component: 'textarea' } },
            ],
        },
    ],
};

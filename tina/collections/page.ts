import { type Collection } from 'tinacms';

export const PageCollection: Collection = {
    name: 'page',
    label: 'Pages',
    path: 'src/content/pages',
    format: 'md',
    fields: [
        {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
        },
        {
            type: 'string',
            name: 'description',
            label: 'Description',
        },
        {
            type: 'object',
            name: 'hero',
            label: 'Hero Section',
            fields: [
                { type: 'string', name: 'title', label: 'Title' },
                { type: 'string', name: 'subtitle', label: 'Subtitle' },
                { type: 'image', name: 'image', label: 'Image' },
                {
                    type: 'object',
                    name: 'cta',
                    label: 'Call to Action',
                    fields: [
                        { type: 'string', name: 'text', label: 'Text' },
                        { type: 'string', name: 'link', label: 'Link' },
                    ],
                },
            ],
        },
        {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
        },
    ],
};

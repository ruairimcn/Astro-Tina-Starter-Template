import { type Collection } from 'tinacms';

export const PostCollection: Collection = {
    name: 'post',
    label: 'Blog Posts',
    path: 'src/content/posts',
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
            type: 'datetime',
            name: 'date',
            label: 'Date',
            required: true,
        },
        {
            type: 'image',
            name: 'featuredImage',
            label: 'Featured Image',
        },
        {
            type: 'string',
            name: 'excerpt',
            label: 'Excerpt',
            ui: {
                component: 'textarea',
            },
        },
        {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
        },
    ],
};

import { defineConfig } from 'tinacms';
import { PageCollection } from './collections/page';
import { PostCollection } from './collections/post';
import { SettingsCollection } from './collections/settings';

export default defineConfig({
    branch: process.env.TINA_BRANCH || 'main',
    clientId: process.env.TINA_CLIENT_ID,
    token: process.env.TINA_TOKEN,
    build: {
        outputFolder: 'admin',
        publicFolder: 'public',
    },
    media: {
        tina: {
            mediaRoot: 'images',
            publicFolder: 'public',
        },
    },
    schema: {
        collections: [
            PageCollection,
            PostCollection,
            SettingsCollection,
        ],
    },
});

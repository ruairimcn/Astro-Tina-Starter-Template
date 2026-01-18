// tina/config.ts
import { defineConfig } from "tinacms";

// tina/collections/page.ts
import "tinacms";
var PageCollection = {
  name: "page",
  label: "Pages",
  path: "src/content/pages",
  format: "md",
  fields: [
    {
      type: "string",
      name: "title",
      label: "Title",
      isTitle: true,
      required: true
    },
    {
      type: "string",
      name: "description",
      label: "Description"
    },
    {
      type: "object",
      name: "hero",
      label: "Hero Section",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "subtitle", label: "Subtitle" },
        { type: "image", name: "image", label: "Image" },
        {
          type: "object",
          name: "cta",
          label: "Call to Action",
          fields: [
            { type: "string", name: "text", label: "Text" },
            { type: "string", name: "link", label: "Link" }
          ]
        }
      ]
    },
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      isBody: true
    }
  ]
};

// tina/collections/post.ts
import "tinacms";
var PostCollection = {
  name: "post",
  label: "Blog Posts",
  path: "src/content/posts",
  format: "md",
  fields: [
    {
      type: "string",
      name: "title",
      label: "Title",
      isTitle: true,
      required: true
    },
    {
      type: "datetime",
      name: "date",
      label: "Date",
      required: true
    },
    {
      type: "image",
      name: "featuredImage",
      label: "Featured Image"
    },
    {
      type: "string",
      name: "excerpt",
      label: "Excerpt",
      ui: {
        component: "textarea"
      }
    },
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      isBody: true
    }
  ]
};

// tina/collections/settings.ts
import "tinacms";
var SettingsCollection = {
  name: "settings",
  label: "Site Settings",
  path: "src/content/settings",
  format: "json",
  ui: {
    global: true,
    allowedActions: {
      create: false,
      delete: false
    }
  },
  fields: [
    {
      type: "string",
      name: "siteName",
      label: "Site Name"
    },
    {
      type: "image",
      name: "logo",
      label: "Logo"
    },
    {
      type: "object",
      name: "navigation",
      label: "Navigation",
      list: true,
      fields: [
        { type: "string", name: "label", label: "Label" },
        { type: "string", name: "link", label: "Link" }
      ]
    },
    {
      type: "object",
      name: "contact",
      label: "Contact Info",
      fields: [
        { type: "string", name: "email", label: "Email" },
        { type: "string", name: "phone", label: "Phone" },
        { type: "string", name: "address", label: "Address", ui: { component: "textarea" } }
      ]
    }
  ]
};

// tina/config.ts
var config_default = defineConfig({
  branch: process.env.TINA_BRANCH || "main",
  clientId: process.env.TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public"
    }
  },
  schema: {
    collections: [
      PageCollection,
      PostCollection,
      SettingsCollection
    ]
  }
});
export {
  config_default as default
};

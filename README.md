# Discord WebP Media Link Converter

A browser extension for Firefox and Chrome that removes Discord's `format`, `width`, and `height` preview parameters from `media.discordapp.net/attachments/*` requests. This allows the browser to load JPGs and PNGs in their original size and format instead of a resized WebP. Typically, you might get these links when you try to open an image in a new tab through the right-click menu, without using the Copy Media Link button first to get a clean link from `cdn.discordapp.com`.

I created this extension as someone who prefers to use browsers for Discord, and since I save a lot of images, WEBP files are less useful to work with than JPG or PNG.

## Example

Before:

```text
https://media.discordapp.net/attachments/111111111111111/111111111111111/IMG_1234.jpg?ex=abc&is=def&hm=ghi&format=webp&width=768&height=1024
```

After:

```text
https://media.discordapp.net/attachments/111111111111111/111111111111111/IMG_1234.jpg?ex=abc&is=def&hm=ghi
```

## Load for development

1. Open Firefox and go to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on**.
3. Select this folder's `manifest.json`.
4. Open or reload a Discord image using a `media.discordapp.net` preview link.

Temporary add-ons remain installed until Firefox restarts.

## Testing

Just run `test.js` in node:

```
node test.js
```
The tests check:

- A WebP preview with `format`, `width`, and `height` is redirected.
- Different width and height values are removed.
- Links without `format=` are unchanged.
- CDN URLs are unchanged.
- The `ex`, `is`, and `hm` query parameters are preserved.
- Malformed URLs are unchanged.

## AI Disclosure
This extension was shaped through Github CoPilot along with my own oversight. I've written JS before, but these days I'm more readily familiar with Python and C#, so I wanted to pull this extension together quickly since it's such a small project.
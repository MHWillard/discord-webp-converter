# Discord WebP Media Link Converter

A Firefox extension that removes Discord's `format`, `width`, and `height` preview parameters from `media.discordapp.net/attachments/*` requests. This allows the browser to load the original media URL instead of a resized WebP representation.

It leaves `cdn.discordapp.com` links unchanged.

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
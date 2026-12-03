# Chrome Discord Original Media Link Converter

A Chrome Manifest V3 extension that redirects matching Discord media preview URLs to the original URL. The Chrome implementation is contained entirely in this directory.

The extension uses static `declarativeNetRequest` rules and only affects:

```text
https://media.discordapp.net/attachments/*
```

It does not modify `cdn.discordapp.com` links.

## Example

Before:

```text
https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h&format=webp&width=768&height=1024
```

After:

```text
https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h
```

The rule removes `&format=` and everything after it. If `format=` is the first query parameter, it removes the query string completely.

## Load for development

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this `chrome` directory.
5. Open or reload a matching Discord media preview.

## Test

From this directory:

```powershell
node test.js
```

Then inspect a matching request in Chrome DevTools on the **Network** tab. Chrome should report the request as redirected by the extension.

## Package

In `chrome://extensions`, use **Pack extension** and select this directory. For the Chrome Web Store, submit the generated `.zip` or `.crx` package and complete the store listing requirements.

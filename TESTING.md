# URL behavior tests

Run the focused test script:

```powershell
node test.js
```

The test script checks:

- A WebP preview with `format`, `width`, and `height` is redirected.
- Different width and height values are removed.
- Links without `format=` are unchanged.
- CDN URLs are unchanged.
- The `ex`, `is`, and `hm` query parameters are preserved.
- Malformed URLs are unchanged.

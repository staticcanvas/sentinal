# Sentinal ${PROJECT_VERSION}

${RELEASE_NOTES}

${PACKAGE_README}

## Package links

- [npm](https://www.npmjs.com/package/${PACKAGE_NAME}/v/${PROJECT_VERSION})
- [JSR](https://jsr.io/${PACKAGE_NAME}/${PROJECT_VERSION})
- [Documentation](https://staticcanvas.github.io/sentinal/)

## CDN bundles

| Bundle | jsDelivr | Unpkg |
| --- | --- | --- |
| ESM | [sentinal.esm.js](https://cdn.jsdelivr.net/npm/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.esm.js) | [sentinal.esm.js](https://unpkg.com/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.esm.js) |
| Minified ESM | [sentinal.esm.min.js](https://cdn.jsdelivr.net/npm/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.esm.min.js) | [sentinal.esm.min.js](https://unpkg.com/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.esm.min.js) |
| UMD | [sentinal.js](https://cdn.jsdelivr.net/npm/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.js) | [sentinal.js](https://unpkg.com/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.js) |
| Minified UMD | [sentinal.min.js](https://cdn.jsdelivr.net/npm/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.min.js) | [sentinal.min.js](https://unpkg.com/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.min.js) |

```html
<script src="https://cdn.jsdelivr.net/npm/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.min.js"></script>
<script>
  const observer = new window.sentinal.Sentinal();
</script>
```

```js
import Sentinal from 'https://unpkg.com/${PACKAGE_NAME}@${PROJECT_VERSION}/dist/sentinal.esm.min.js';

const observer = new Sentinal();
```

The attachments include the browser bundles, ESM and CommonJS bundles, source maps, zip and tar.gz archives, and SHA-256 checksums.

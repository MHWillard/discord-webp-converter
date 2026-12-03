const DISCORD_MEDIA_HOST = "media.discordapp.net";

function originalMediaUrl(rawUrl) {
  let url;

  try {
    url = new URL(rawUrl);
  } catch (_error) {
    return null;
  }

  if (url.hostname !== DISCORD_MEDIA_HOST) {
    return null;
  }

  const formatMatch = rawUrl.match(/[?&]format=/i);
  if (!formatMatch || formatMatch.index === undefined) {
    return null;
  }

  let revisedUrl = rawUrl.slice(0, formatMatch.index);

  if (rawUrl[formatMatch.index] === "?") {
    revisedUrl = rawUrl.slice(0, formatMatch.index);
  }

  return revisedUrl === rawUrl ? null : revisedUrl;
}

browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    const revisedUrl = originalMediaUrl(details.url);

    if (!revisedUrl) {
      return {};
    }

    return { redirectUrl: revisedUrl };
  },
  {
    urls: ["*://media.discordapp.net/attachments/*"],
    types: ["main_frame", "image", "media", "object", "xmlhttprequest"]
  },
  ["blocking"]
);

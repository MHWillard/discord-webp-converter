const assert = require("node:assert/strict");

function originalMediaUrl(rawUrl) {
  let url;

  try {
    url = new URL(rawUrl);
  } catch (_error) {
    return null;
  }

  if (url.hostname !== "media.discordapp.net") {
    return null;
  }

  const formatMatch = rawUrl.match(/[?&]format=/i);
  if (!formatMatch || formatMatch.index === undefined) {
    return null;
  }

  const revisedUrl = rawUrl.slice(0, formatMatch.index);
  return revisedUrl === rawUrl ? null : revisedUrl;
}

const cases = [
  [
    "https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h&format=webp&width=768&height=1024",
    "https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h"
  ],
  [
    "https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h&format=png&q=1",
    "https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h"
  ],
  [
    "https://cdn.discordapp.com/attachments/a/b.jpg?ex=e&is=i&hm=h&",
    null
  ],
  [
    "https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h",
    null
  ]
];

for (const [input, expected] of cases) {
  assert.equal(originalMediaUrl(input), expected);
}

console.log("URL conversion checks passed");

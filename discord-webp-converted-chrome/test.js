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
    "https://media.discordapp.net/attachments/a/b.jpg?format=webp&width=400",
    "https://media.discordapp.net/attachments/a/b.jpg"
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

const manifest = require("./manifest.json");
const rules = require("./rules.json");

assert.equal(manifest.manifest_version, 3);
assert.ok(manifest.permissions.includes("declarativeNetRequest"));
assert.ok(rules.every((rule) => rule.action.type === "redirect"));

function applyDeclarativeRule(rawUrl) {
  for (const rule of rules) {
    const regex = new RegExp(rule.condition.regexFilter, "i");
    if (regex.test(rawUrl)) {
      const substitution = rule.action.redirect.regexSubstitution;
      return rawUrl.replace(regex, substitution.replace("\\1", "$1"));
    }
  }

  return rawUrl;
}

assert.equal(
  applyDeclarativeRule("https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h&format=webp&width=768&height=1024"),
  "https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h"
);

assert.equal(
  applyDeclarativeRule("https://media.discordapp.net/attachments/a/b.jpg?format=webp&width=400"),
  "https://media.discordapp.net/attachments/a/b.jpg"
);

assert.equal(
  applyDeclarativeRule("https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h"),
  "https://media.discordapp.net/attachments/a/b.jpg?ex=e&is=i&hm=h"
);

assert.equal(
  applyDeclarativeRule("https://cdn.discordapp.com/attachments/a/b.jpg?ex=e&is=i&hm=h&format=webp&width=400"),
  "https://cdn.discordapp.com/attachments/a/b.jpg?ex=e&is=i&hm=h&format=webp&width=400"
);

console.log("Chrome URL conversion checks passed");

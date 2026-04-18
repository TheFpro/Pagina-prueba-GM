const imageModules = import.meta.glob("../assets/*.{jpg,jpeg,png,webp,svg}", {
  eager: true,
  as: "url",
});

const assetMap = new Map<string, string>();

for (const [path, url] of Object.entries(imageModules)) {
  const fileName = path.split("/").pop();
  if (!fileName) continue;

  const normalizedFileName = fileName.toLowerCase();
  assetMap.set(normalizedFileName, url as string);

  const nameWithoutExt = normalizedFileName.replace(/\.[^.]+$/, "");
  if (!assetMap.has(nameWithoutExt)) {
    assetMap.set(nameWithoutExt, url as string);
  }
}

const supportedExtensions = [".jpg", ".jpeg", ".png", ".webp", ".svg"];

export function getAsset(name: string) {
  const normalized = name.trim().toLowerCase();

  if (assetMap.has(normalized)) {
    return assetMap.get(normalized)!;
  }

  const nameWithExt = supportedExtensions
    .map((ext) => `${normalized}${ext}`)
    .find((candidate) => assetMap.has(candidate));

  if (nameWithExt) {
    return assetMap.get(nameWithExt)!;
  }

  throw new Error(`Asset not found: ${name}`);
}

export function hasAsset(name: string) {
  try {
    return Boolean(getAsset(name));
  } catch {
    return false;
  }
}

export const images = assetMap;

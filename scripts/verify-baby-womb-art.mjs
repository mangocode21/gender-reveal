import { readFile } from "node:fs/promises";

const componentSource = await readFile("components/BabyWomb.tsx", "utf8");
const homePageSource = await readFile("app/page.tsx", "utf8");
const homePageSparkleSource = await readFile(
  "components/HomepageSparkleField.tsx",
  "utf8"
).catch(() => "");
const globalStyles = await readFile("app/globals.css", "utf8");

const requiredMarkers = [
  "premium-womb-neutral-shell",
  "premium-womb-shell",
  "premium-womb-refraction",
  "premium-floating-shape-field",
  "premium-baby-separation-halo",
  "premium-baby-soft-realistic",
  "premium-baby-sweet-cherub",
  "premium-baby-body",
  "premium-baby-face",
  "premium-sparkle-halo",
  "Sweet cherub baby floating inside a neutral glowing storybook womb"
];

const missingMarkers = requiredMarkers.filter(
  (marker) => !componentSource.includes(marker)
);

if (missingMarkers.length > 0) {
  throw new Error(
    `BabyWomb artwork is missing premium storybook markers: ${missingMarkers.join(
      ", "
    )}`
  );
}

const requiredStyleMarkers = [
  ".premium-page-sparkle-field",
  ".premium-page-sparkle",
  ".premium-womb-neutral-shell",
  ".premium-floating-shape-field",
  ".premium-baby-separation-halo",
  ".premium-baby-soft-realistic",
  ".premium-baby-sweet-cherub",
  "#fff8ee",
  "#fffdf8",
  "#e6b95f"
];

const missingStyleMarkers = requiredStyleMarkers.filter(
  (marker) => !globalStyles.includes(marker)
);

if (missingStyleMarkers.length > 0) {
  throw new Error(
    `BabyWomb styles are missing diagonal split markers: ${missingStyleMarkers.join(
      ", "
    )}`
  );
}

const requiredHomePageMarkers = [
  "HomepageSparkleField",
  "premium-page-sparkle-field"
];

const homepageSparkleContract = `${homePageSource}\n${homePageSparkleSource}`;
const missingHomePageMarkers = requiredHomePageMarkers.filter(
  (marker) => !homepageSparkleContract.includes(marker)
);

if (missingHomePageMarkers.length > 0) {
  throw new Error(
    `Homepage is missing the elegant sparkle field markers: ${missingHomePageMarkers.join(
      ", "
    )}`
  );
}

const wombCssBlocks = [
  ...globalStyles.matchAll(
    /\.premium-womb(?:-shell|-neutral-shell|-refraction)[\s\S]*?\n}/g
  )
]
  .map((match) => match[0])
  .join("\n");

const previousWombColors = [
  "#e77bb0",
  "#bf83d9",
  "#83b9e8",
  "231, 123, 176",
  "191, 131, 217",
  "131, 185, 232",
  "143, 207, 255",
  "255, 143, 189"
];

const retainedWombColors = previousWombColors.filter((color) =>
  wombCssBlocks.includes(color)
);

if (retainedWombColors.length > 0) {
  throw new Error(
    `Neutral womb styles still include previous pink/blue split colors: ${retainedWombColors.join(
      ", "
    )}`
  );
}

if (
  componentSource.includes("<img") ||
  componentSource.includes("next/image") ||
  homePageSparkleSource.includes("<img") ||
  homePageSparkleSource.includes("next/image")
) {
  throw new Error("BabyWomb must stay lightweight and not depend on image files.");
}

const revertedMarkers = [
  "premium-baby-aura",
  "premium-baby-hand-highlight",
  "premium-womb-diagonal-split"
];
const stillPresentMarkers = revertedMarkers.filter((marker) =>
  `${componentSource}\n${globalStyles}`.includes(marker)
);

if (stillPresentMarkers.length > 0) {
  throw new Error(
    `BabyWomb still includes Sunlight baby revision markers: ${stillPresentMarkers.join(
      ", "
    )}`
  );
}

console.log("BabyWomb premium storybook artwork markers verified.");

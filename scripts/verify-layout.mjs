import { execFile, spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { mkdir } from "node:fs/promises";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const port = 3010;
const baseUrl = `http://127.0.0.1:${port}`;
const outputDir = "output/playwright";

function run(command, args, options = {}) {
  const commandName = process.platform === "win32" ? "cmd.exe" : command;
  const commandArgs = process.platform === "win32" ? ["/c", command, ...args] : args;

  return execFileAsync(commandName, commandArgs, {
    timeout: 45000,
    windowsHide: true,
    ...options
  });
}

function runBinary(command, args, options = {}) {
  return execFileAsync(command, args, {
    timeout: 45000,
    windowsHide: true,
    ...options
  });
}

function localChromiumPath() {
  if (process.env.CHROMIUM_PATH) {
    return process.env.CHROMIUM_PATH;
  }

  if (process.platform === "win32" && process.env.LOCALAPPDATA) {
    return `${process.env.LOCALAPPDATA}\\ms-playwright\\chromium_headless_shell-1223\\chrome-headless-shell-win64\\chrome-headless-shell.exe`;
  }

  return "chromium";
}

async function captureViewport(width, height, url, fileName) {
  const screenshotPath = `${process.cwd().replace(/\\/g, "/")}/${outputDir}/${fileName}`;
  const chromiumPath = localChromiumPath();
  const chromiumDirectory = chromiumPath.includes("\\")
    ? chromiumPath.slice(0, chromiumPath.lastIndexOf("\\"))
    : process.cwd();

  await runBinary(chromiumPath, [
    "--disable-gpu",
    "--disable-software-rasterizer",
    "--disable-dev-shm-usage",
    "--disable-features=UseSkiaRenderer,VizDisplayCompositor",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--virtual-time-budget=1000",
    `--window-size=${width},${height}`,
    `--screenshot=${screenshotPath}`,
    url
  ], { cwd: chromiumDirectory });
}

async function waitForServer() {
  const deadline = Date.now() + 20000;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) {
        return;
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  throw new Error(`Timed out waiting for ${baseUrl}`);
}

async function stopServer(server) {
  if (!server.pid) {
    return;
  }

  server.kill();

  if (process.platform === "win32") {
    await run("taskkill.exe", ["/pid", String(server.pid), "/T", "/F"], {
      timeout: 5000
    }).catch(() => {});
    return;
  }

  server.kill("SIGTERM");
}

async function verifyResponsiveSource() {
  const [homePageSource, resultsPageSource, resultsRevealSource, babyWombSource, confettiSource, guessFormSource, globalCssSource] = await Promise.all([
    readFile("app/page.tsx", "utf8"),
    readFile("app/results/page.tsx", "utf8"),
    readFile("components/ResultsReveal.tsx", "utf8"),
    readFile("components/BabyWomb.tsx", "utf8"),
    readFile("components/Confetti.tsx", "utf8"),
    readFile("components/GuessForm.tsx", "utf8"),
    readFile("app/globals.css", "utf8")
  ]);

  return {
    usesSemanticHomeSizing:
      homePageSource.includes("home-heading") &&
      homePageSource.includes("home-copy") &&
      homePageSource.includes("home-art-shell") &&
      !homePageSource.includes("text-[clamp(1.75rem,7.8vw,6.2rem)]"),
    capsHeadlineScale:
      globalCssSource.includes(".home-heading") &&
      globalCssSource.includes("font-size: clamp(1.65rem, 7vw, 4.9rem);"),
    compactsGuessForm:
      globalCssSource.includes("min-height: 4.2rem;") &&
      globalCssSource.includes("padding: 0.9rem 1rem;") &&
      !globalCssSource.includes("min-height: 7.5rem;"),
    updatesNameInputAndChoiceHearts:
      guessFormSource.includes("placeholder=\"e.g. Auntie Esther\"") &&
      !guessFormSource.includes("placeholder=\"e.g. Aunt Mae\"") &&
      globalCssSource.includes(".guess-name-input:focus-visible") &&
      globalCssSource.includes(".guess-input-shell:focus-within") &&
      !globalCssSource.includes("0 0 0 4px rgba(255, 143, 189, 0.14)") &&
      globalCssSource.includes(".guess-choice-icon-boy .guess-choice-heart") &&
      globalCssSource.includes("fill: #2f82d8;") &&
      globalCssSource.includes(".guess-choice-icon-girl .guess-choice-heart") &&
      globalCssSource.includes("fill: #d74486;"),
    usesShieldCheckSavedIcon:
      guessFormSource.includes("guess-saved-shield") &&
      guessFormSource.includes("guess-saved-check") &&
      !guessFormSource.includes("<span className=\"guess-saved-icon\"") &&
      globalCssSource.includes(".guess-saved-shield") &&
      globalCssSource.includes(".guess-saved-check") &&
      !globalCssSource.includes(".guess-saved-icon::after"),
    addsInteractiveWomb:
      homePageSource.includes("<BabyWomb interactive />") &&
      resultsRevealSource.includes("<BabyWomb celebrating />") &&
      !resultsRevealSource.includes("<BabyWomb interactive") &&
      (babyWombSource.includes("'use client'") || babyWombSource.includes("\"use client\"")) &&
      babyWombSource.includes("type BabyWombProps") &&
      babyWombSource.includes("interactive = false") &&
      babyWombSource.includes("handlePointerMove") &&
      babyWombSource.includes("handleSparkleBurst") &&
      babyWombSource.includes("baby-womb-interactive") &&
      babyWombSource.includes("womb-extra-sparkle-field") &&
      babyWombSource.includes("womb-sparkle-burst") &&
      globalCssSource.includes(".womb-gradient-pink-blue") &&
      globalCssSource.includes(".baby-womb-interactive") &&
      globalCssSource.includes(".womb-extra-sparkle") &&
      globalCssSource.includes(".womb-sparkle-burst") &&
      globalCssSource.includes("@keyframes wombSparkleBurst"),
    adds3DHeartsAndLargerBaby:
      guessFormSource.includes("guess-choice-heart-3d") &&
      guessFormSource.includes("guess-choice-heart-boy") &&
      guessFormSource.includes("guess-choice-heart-girl") &&
      guessFormSource.includes("guess-choice-heart-gloss") &&
      globalCssSource.includes(".guess-choice-heart-3d") &&
      globalCssSource.includes(".guess-choice-heart-face") &&
      globalCssSource.includes(".guess-choice-heart-depth") &&
      globalCssSource.includes(".guess-choice-heart-gloss") &&
      globalCssSource.includes("@keyframes heart3DPulse") &&
      globalCssSource.includes(".guess-choice-button:hover .guess-choice-heart-3d") &&
      globalCssSource.includes(".guess-choice-button:active .guess-choice-heart-3d") &&
      globalCssSource.includes(".guess-choice-heart-3d {") &&
      globalCssSource.includes("animation: none;") &&
      babyWombSource.includes("top-[26%] h-[49%] w-[54%]") &&
      babyWombSource.includes("top-[27%] h-[46%] w-[50%]") &&
      !resultsRevealSource.includes("<BabyWomb interactive"),
    addsBiggerBabyInteraction:
      babyWombSource.includes("${motion.x * 0.62}deg") &&
      babyWombSource.includes("Math.max(-8, Math.min(8") &&
      babyWombSource.includes("Math.max(-6, Math.min(6") &&
      babyWombSource.includes("reactionKey") &&
      babyWombSource.includes("setReactionKey") &&
      babyWombSource.includes("premium-baby-reaction-shell") &&
      babyWombSource.includes("baby-womb-reacting") &&
      babyWombSource.includes("h-3 w-3 bg-white") &&
      babyWombSource.includes("h-2.5 w-2.5 bg-gold") &&
      globalCssSource.includes(".premium-baby-reaction-shell") &&
      globalCssSource.includes(".baby-womb-reacting") &&
      globalCssSource.includes("animation: babyWombReact 720ms") &&
      globalCssSource.includes("@keyframes babyWombReact") &&
      globalCssSource.includes("animation: wombSparkleBurst 820ms") &&
      globalCssSource.includes("translate3d(0, -1.55rem, 0) scale(2.15)") &&
      !resultsRevealSource.includes("<BabyWomb interactive"),
    keepsRevealPromptOneLine:
      resultsRevealSource.includes("whitespace-nowrap") &&
      !resultsRevealSource.includes("safe-wrap mt-2 font-display") &&
      !resultsRevealSource.includes("<BabyWomb interactive"),
    updatesResultsWelcomeCopy:
      resultsRevealSource.includes("A sweet baby girl is on the way. Welcome, baby Sunlight.") &&
      !resultsRevealSource.includes("Thank you for being part of our special moment. Every guess made this celebration even sweeter.") &&
      !resultsRevealSource.includes("<BabyWomb interactive"),
    addsResultsCelebrationAndScroll:
      resultsRevealSource.includes("<BabyWomb celebrating />") &&
      !resultsRevealSource.includes("<BabyWomb interactive") &&
      babyWombSource.includes("celebrating = false") &&
      babyWombSource.includes("baby-womb-celebrating") &&
      babyWombSource.includes("premium-baby-celebration-shell") &&
      babyWombSource.includes("baby-womb-celebration-dance") &&
      globalCssSource.includes(".baby-womb-celebrating") &&
      globalCssSource.includes(".premium-baby-celebration-shell") &&
      globalCssSource.includes(".baby-womb-celebration-dance") &&
      globalCssSource.includes("@keyframes babyWombCelebrationDance") &&
      globalCssSource.includes(".baby-womb-celebration-dance") &&
      globalCssSource.includes("animation: none;") &&
      resultsPageSource.includes("results-page") &&
      resultsPageSource.includes("results-stage") &&
      resultsPageSource.includes("results-data-grid") &&
      !resultsPageSource.includes("[&>section]:h-full") &&
      globalCssSource.includes(".results-page") &&
      globalCssSource.includes("height: auto;") &&
      globalCssSource.includes("overflow-y: auto;") &&
      globalCssSource.includes(".results-stage") &&
      globalCssSource.includes(".results-data-grid") &&
      !resultsRevealSource.includes("<BabyWomb interactive"),
    boostsResultsSparklesAndConfetti:
      resultsRevealSource.includes("<Confetti intensity=\"celebration\" />") &&
      confettiSource.includes("type ConfettiIntensity = \"standard\" | \"celebration\"") &&
      confettiSource.includes("intensity = \"standard\"") &&
      confettiSource.includes("celebrationPieceCount") &&
      confettiSource.includes("confetti-layer-celebration") &&
      confettiSource.includes("confetti-piece") &&
      babyWombSource.includes("celebrationWombSparkles") &&
      babyWombSource.includes("womb-celebration-sparkle-field") &&
      babyWombSource.includes("womb-celebration-sparkle") &&
      babyWombSource.includes("celebrating &&") &&
      globalCssSource.includes(".womb-celebration-sparkle-field") &&
      globalCssSource.includes(".womb-celebration-sparkle") &&
      globalCssSource.includes(".confetti-layer-celebration") &&
      globalCssSource.includes(".confetti-piece") &&
      homePageSource.includes("<BabyWomb interactive />") &&
      !resultsRevealSource.includes("<BabyWomb interactive"),
    removesBabyFaceHeart:
      babyWombSource.includes("premium-baby-face") &&
      babyWombSource.includes("symbol === \"heart\"") &&
      !babyWombSource.includes("right-[-10%] top-[-7%]") &&
      !resultsRevealSource.includes("<BabyWomb interactive"),
    boostsPageBackgroundOnly:
      globalCssSource.includes("rgba(255, 143, 189, 0.32)") &&
      globalCssSource.includes("rgba(143, 207, 255, 0.36)") &&
      globalCssSource.includes("linear-gradient(145deg, #fffaf3 0%, #fff0f7 34%, #f4f1ff 66%, #eaf8ff 100%)") &&
      globalCssSource.includes("radial-gradient(circle at 30% 34%, rgba(255, 143, 189, 0.34), transparent 36%)") &&
      globalCssSource.includes("radial-gradient(circle at 70% 38%, rgba(143, 207, 255, 0.36), transparent 38%)")
  };
}

await mkdir(outputDir, { recursive: true });
let completed = false;

const isWindows = process.platform === "win32";
const server = spawn(
  isWindows ? "cmd.exe" : "npm",
  isWindows
    ? ["/c", "npm.cmd", "run", "start", "--", "-p", String(port)]
    : ["run", "start", "--", "-p", String(port)],
  {
  cwd: process.cwd(),
  stdio: "ignore",
  windowsHide: true
  }
);

try {
  await waitForServer();

  const homeHtml = await fetch(baseUrl).then((response) => response.text());
  const resultsHtml = await fetch(`${baseUrl}/results`).then((response) =>
    response.text()
  );

  const checks = {
    responsiveSource: await verifyResponsiveSource(),
    home: {
      hasHeadline: homeHtml.includes("What do you think") &&
        homeHtml.includes("baby Sunlight") &&
        homeHtml.includes("will be?"),
      hasSplitGuessCopy: homeHtml.includes("Cast your guess before the big reveal!") &&
        homeHtml.includes("- Choose") &&
        homeHtml.includes("Team Boy") &&
        homeHtml.includes("Team Girl") &&
        !homeHtml.includes("Cast your guess before the big reveal: choose"),
      hasOptionalName: homeHtml.includes("Name is optional") ||
        homeHtml.includes("Leave blank to vote"),
      hidesActualGender: !homeHtml.includes("A sweet baby boy is on the way.") &&
        !homeHtml.includes("A sweet baby girl is on the way.")
    },
    results: {
      hasRevealHeadline: resultsHtml.includes("The baby is a"),
      hasVoteStats: resultsHtml.includes("Team guesses") ||
        resultsHtml.includes("Votes are taking a tiny pause"),
      hasRecentGuesses: resultsHtml.includes("Guest love") ||
        resultsHtml.includes("Votes are taking a tiny pause")
    }
  };

  const failed = Object.entries(checks).flatMap(([page, pageChecks]) =>
    Object.entries(pageChecks)
      .filter(([, passed]) => !passed)
      .map(([name]) => `${page}.${name}`)
  );

  if (failed.length > 0) {
    throw new Error(`Layout verification failed: ${failed.join(", ")}`);
  }

  if (process.env.CAPTURE_SCREENSHOTS === "true") {
    try {
      await captureViewport(390, 844, baseUrl, "home-390x844.png");
      await captureViewport(375, 667, baseUrl, "home-375x667.png");
      await captureViewport(1440, 900, baseUrl, "home-1440x900.png");
      await captureViewport(1440, 960, `${baseUrl}/results`, "results-final-desktop.png");
    } catch (error) {
      console.warn(`Screenshot capture skipped: ${error.message}`);
    }
  }

  console.log(JSON.stringify(checks, null, 2));
  completed = true;
} finally {
  await stopServer(server);
  if (completed) {
    process.exit(0);
  }
}

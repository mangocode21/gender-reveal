import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const checks = [];

function check(description, condition) {
  checks.push({ description, condition });
}

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

const layout = read("app/layout.tsx");
const packageJson = read("package.json");
const globalsCss = read("app/globals.css");
const musicControlPath = "components/MusicControl.tsx";
const musicReadmePath = "public/music/README.md";

const musicControlExists = existsSync(join(root, musicControlPath));
const musicControl = musicControlExists ? read(musicControlPath) : "";
const musicReadme = existsSync(join(root, musicReadmePath)) ? read(musicReadmePath) : "";

check("package.json exposes the music verification script", packageJson.includes('"test:music"'));
check("MusicControl component exists", musicControlExists);
check("Root layout renders the music control once", layout.includes("<MusicControl />"));
check("Root layout imports the music control", layout.includes('from "@/components/MusicControl"'));
check("Homepage music path is wired", musicControl.includes("/music/baby-sunlight-home-loop.mp3"));
check("Results music path is wired", musicControl.includes("/music/baby-sunlight-reveal-celebration.mp3"));
check("Homepage track is configured to loop", musicControl.includes("loop: true"));
check("Reveal track is configured not to loop", musicControl.includes("loop: false"));
check("Homepage track stays background-volume", /volume:\s*0\.(2[5-9]|3[0-9]|40)\b/.test(musicControl));
check("Results route switches to reveal music", musicControl.includes('pathname.startsWith("/results")'));
check("Music preference persists after visitor opt-in", musicControl.includes("localStorage"));
check("Music playback uses a user-controlled button", musicControl.includes("handleToggleMusic"));
check("Music control CSS is present", globalsCss.includes(".music-control"));
check("Music folder documents the exact required filenames", musicReadme.includes("baby-sunlight-home-loop.mp3") && musicReadme.includes("baby-sunlight-reveal-celebration.mp3"));

const failed = checks.filter((item) => !item.condition);

if (failed.length > 0) {
  console.error("Music integration verification failed:");
  for (const item of failed) {
    console.error(`- ${item.description}`);
  }
  process.exit(1);
}

console.log("Music integration verification passed.");

import { execSync } from "node:child_process";

const isCI = Boolean(process.env.CI);
const isDisabled = process.env.LEFTHOOK === "0";

if (isCI || isDisabled) {
  console.log("Skipping Git hooks installation.");
} else {
  execSync("lefthook install", {
    stdio: "inherit",
  });
}

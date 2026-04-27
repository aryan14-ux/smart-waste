import { spawn } from "node:child_process";
import process from "node:process";

const commands = [
  { name: "backend", command: "npm", args: ["--prefix", "backend", "run", "dev"] },
  { name: "frontend", command: "npm", args: ["--prefix", "frontend", "run", "dev"] },
];

const children = commands.map(({ name, command, args }) => {
  const child = spawn(command, args, {
    stdio: "inherit",
    shell: true,
    env: process.env,
  });

  child.on("exit", (code, signal) => {
    if (code !== 0 && signal !== "SIGTERM") {
      console.error(`${name} exited with code ${code ?? "unknown"}`);
      process.exitCode = code ?? 1;
    }
  });

  return child;
});

const shutdown = () => {
  for (const child of children) {
    child.kill("SIGTERM");
  }
  process.exit();
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
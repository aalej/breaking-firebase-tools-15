const { spawn } = require("child_process");

const sesameCommands = ["--open-sesame", "--close-sesame"]
const existingCommands = ["experiments:enable", "experiments:disable"]
const commandsToTest = [...sesameCommands, ...existingCommands];

describe("Test", () => {
  for (let comand of commandsToTest) {
    if (sesameCommands.includes(comand)) {
      it(`shoud not find sesame command: ${comand}`, async () => {
        await expect(testCommand(comand)).rejects.toThrow("err");
      });
    } else {
      it(`should be find experiment command: ${comand}`, async () => {
        await expect(testCommand(comand)).resolves.toBe("ok");
      });
    }
  }
});

async function testCommand(command) {
  return new Promise((res, rej) => {
    const child = spawn(`firebase`, [command], {
      stdio: "pipe",
      cwd: process.cwd(),
      env: process.env,
    });

    let buffer = "";

    const sigintTimer = setTimeout(() => {
      child.kill("SIGINT");
      if (sigintTimer) clearTimeout(sigintTimer);
    }, 2_000);

    child.stdout.on("data", (chunk) => {
      buffer += chunk.toString();
    });

    child.on("close", () => {
      if (sigintTimer) clearTimeout(sigintTimer);
      if (buffer.includes("is not a Firebase command")) {
        // we are just testing if the CLI "registers" the command
        return rej(new Error("err"));
      }

      return res(`ok`);
    });
  });
}

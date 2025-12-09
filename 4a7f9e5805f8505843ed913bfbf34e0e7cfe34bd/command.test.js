const { readFileSync } = require("fs");
const { spawn } = require("child_process")

const realCommands = [...JSON.parse(readFileSync("./commands.json", { encoding: "utf-8" }))]
const fakeCommands = ['inits', 'noway', 'thisisfake', 'iseedeadpeople']

const commandsToTest = [...realCommands, ...fakeCommands]

describe("Test", () => {
    for (let comand of commandsToTest) {
        if (realCommands.includes(comand)) {
            it(`should be succeed with valid command: ${comand}`, async () => {
                await expect(testCommand(comand)).resolves.toBe('ok')
            })
        } else {
            it(`should be error with fake command: ${comand}`, async () => {
                await expect(testCommand(comand)).rejects.toThrow('err')
            })
        }
    }

    console.warn("THIS TEST WILL RUN FOR ABOUT ~4 MINTUES")
})

async function testCommand(command) {
    return new Promise((res, rej) => {
        const child = spawn(`firebase`, [command], {
            stdio: 'pipe',
            cwd: process.cwd(),
            env: process.env
        })

        let buffer = ""

        const sigintTimer = setTimeout(() => {
            child.kill("SIGINT")
            if (sigintTimer) clearTimeout(sigintTimer)
        }, 2_000);

        child.stdout.on("data", (chunk) => {
            buffer += chunk.toString()
        })

        child.on("close", () => {
            if (sigintTimer) clearTimeout(sigintTimer)
            if (buffer.includes("is not a Firebase command")) { // we are just testing if the CLI "registers" the command
                return rej(new Error('err'))
            }

            return res(`ok`)
        })
    })
}
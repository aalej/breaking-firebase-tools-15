const { spawn, execSync } = require("child_process")

const commandsToTest = ["functions:config:clone", "functions:config:set", "functions:config:unset"]

describe("Test", () => {
    execSync("firebase experiments:disable legacyRuntimeConfigCommands")
    for (let comand of commandsToTest) {
        it(`should show deprecation notice with legacyRuntimeConfigCommands disabled: ${comand}`, async () => {
            const res = await testCommand(comand)
            expect(res.stdoutData).toContain('Error: DEPRECATION NOTICE: Action required before ')
        })
    }
})

async function testCommand(command) {
    return new Promise((res, rej) => {
        const child = spawn(`firebase`, [command], {
            stdio: 'pipe',
            cwd: process.cwd(),
            env: process.env
        })

        let stdoutData = ""

        const sigintTimer = setTimeout(() => {
            child.kill("SIGINT")
            if (sigintTimer) clearTimeout(sigintTimer)
        }, 2_000);

        child.stdout.on("data", (chunk) => {
            stdoutData += chunk.toString()
        })

        child.on("close", () => {
            if (sigintTimer) clearTimeout(sigintTimer)
            return res({
                stdoutData,
            })
        })
    })
}

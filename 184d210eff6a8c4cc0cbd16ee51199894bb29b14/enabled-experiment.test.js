const { spawn, execSync } = require("child_process")

const commandsToTest = ["functions:config:clone", "functions:config:set", "functions:config:unset"]

describe("Test", () => {
    execSync("firebase experiments:enable legacyRuntimeConfigCommands")
    for (let comand of commandsToTest) {
        it(`should show no active project error with legacyRuntimeConfigCommands enabled: ${comand}`, async () => {
            const res = await testCommand(comand)
            expect(res.stdoutData).toContain('Error: No currently active project')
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

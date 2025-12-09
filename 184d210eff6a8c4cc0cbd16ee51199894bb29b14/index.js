const { spawn } = require("child_process")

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


async function main() {
    const res = await testCommand("functions:config:set")

    console.log(res)
}

main()
// Some of the tests are expected to fail since it uses different emulator version, etc. so the message will not match
// REMEMBER TO READ WHICH TEST FAILS AND IF THAT ERROR MAKES SENSE

const { readFileSync } = require("fs");
const { spawn, execSync } = require("child_process")

const commandOutputs = JSON.parse(readFileSync("./commands-loggedout-project-opt-error.json", { encoding: "utf-8" }))

describe("Test", () => {
    execSync("firebase logout")
    for (let command of Object.keys(commandOutputs)) {
        it(`should be succeed with valid command: ${command}`, async () => {
            const res = await testCommandWithResponse(command, ['--project', "somefakeprojectidonthaveaccessto"])
            expect(res).toEqual(commandOutputs[command])
        }, 30_000)
    }

    console.warn("THIS TEST WILL RUN FOR ABOUT ~4 MINTUES")
})

async function testCommandWithResponse(command, commandArgs) {
    console.log(`Running firebase ${command} ${commandArgs.join(" ")}`)
    return new Promise((res, _) => {
        const child = spawn(`firebase`, [command, ...commandArgs], {
            stdio: 'pipe',
            cwd: process.cwd(),
            env: process.env
        })

        let stdoutData = ""
        let stderrData = ""

        const sigintTimer = setTimeout(() => {
            if (sigintTimer) clearTimeout(sigintTimer)
            child.kill("SIGINT")
        }, 10_000); // DO NOT LOWER THIS JUST TRUST ME. SOME NETWORK REQUEST TAKE A WHILE TO COMPLETE

        child.stdout.on("data", (chunk) => {
            stdoutData += chunk.toString()
            console.log(chunk.toString())
        })

        child.stdout.on("error", (chunk) => {
            stdoutData += chunk.toString()
            console.log(chunk.toString())
        })


        // i have no idea why some commands use stderr while most use stdout
        child.stderr.on("data", (chunk) => {
            stderrData += chunk.toString()
            console.log(chunk.toString())
        })
        child.stderr.on("error", (chunk) => {
            stderrData += chunk.toString()
            console.log(chunk.toString())
        })

        child.on("error", (err) => {
            console.log(err)
        })

        child.on("close", (code, signal) => {
            if (sigintTimer) clearTimeout(sigintTimer)
            return res({
                code,
                signal, // probably not needed(???), but I want to be super sure outputs are the same
                stdoutData,
                stderrData,
            })
        })
    })
}
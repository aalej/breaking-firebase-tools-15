// expect an error like "you don't have access to this project" or something

const { exec, spawn, execSync } = require("child_process");
const { writeFileSync } = require("fs");

async function getFirebaseToolsPath() {
    return await new Promise((res, rej) => {
        let bufferString = "";
        const rejTimeout = setTimeout(rej, 5_000)
        const npmSpawnPath = exec("npm root -g"); // For some reason, execSync has extra string so I can't parse it
        npmSpawnPath.stdout?.on("data", (data) => {
            bufferString += data;
        });

        npmSpawnPath.stdout?.on("end", async () => {
            const rootPath = bufferString.toString().trim();
            clearInterval(rejTimeout)
            res(`${rootPath}/firebase-tools`)
        });
    })
}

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

async function main() {
    const firebaseToolsPath = await getFirebaseToolsPath()
    const rawCommands = require(firebaseToolsPath).cli.commands

    const commandNames = rawCommands.map(c => c["_name"])
    // const commandNames = ["appdistribution:testers:list", "auth:export", "auth:import", "emulators:exec", "logout"]
    // const commandNames = ["appdistribution:testers:list"]
    console.warn("THIS WILL RUN FOR A WHILE, MAKE COFFEE OR SOMETHING")

    execSync("firebase logout")
    const commandsAndOutpusMaps = {}
    for (let command of commandNames) {
        const res = await testCommandWithResponse(command, ["--project", "somefakeprojectidonthaveaccessto"])
        commandsAndOutpusMaps[command] = {
            ...res
        }
    }

    writeFileSync("./commands-loggedout-project-opt-error.json", JSON.stringify(commandsAndOutpusMaps, null, 2))
}

main()
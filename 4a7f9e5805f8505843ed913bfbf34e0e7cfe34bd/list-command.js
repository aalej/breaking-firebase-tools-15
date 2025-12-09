const { exec } = require("child_process");
const { writeFileSync } = require("fs");

async function getFirebaseToolsPath() {
    return await new Promise((res, rej) => {
        let bufferString = "";
        const rejTimeout = setTimeout(rej, 2_000)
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

async function main() {
    const firebaseToolsPath = await getFirebaseToolsPath()
    const rawCommands = require(firebaseToolsPath).cli.commands

    const commandNames = rawCommands.map(c => c["_name"])

    writeFileSync("./commands.json", JSON.stringify(commandNames, null, 2))

    console.log(commandNames)
}

main()
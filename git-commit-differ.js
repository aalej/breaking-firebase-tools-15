const { exec, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { exit } = require('process');

const rawPath = process.argv[2];
const masterBranch = process.argv[3];
const otherBranch = process.argv[4];
const targetDir = path.resolve(rawPath);


if (!fs.existsSync(targetDir)) {
    console.error(`Target dir ${targetDir} does not exist`)
    exit(1)
}

if (!masterBranch) {
    console.error(`Missing master branch arg`)
    exit(1)
}

if (!otherBranch) {
    console.error(`Missing other branch arg`)
    exit(1)
}

const LIMIT = 9001; // it's over 9000! TODO: jokes aside, lower this to a more reasonable number
const SEPARATOR = `|SEPARATOR|`
const FORMAT = `%H$${SEPARATOR}%s`;

async function main() {
    const masterBranchLogs = execSync(`git log ${masterBranch} -n ${LIMIT} --pretty=format:"${FORMAT}"`, {
        cwd: targetDir,
        encoding: "utf-8"
    });
    const masterBranchCommits = masterBranchLogs.split('\n').reduce((map, commitInfo) => {
        const [hash, message] = commitInfo.split(SEPARATOR);
        map[hash] = message
        return map
    }, {})

    const otherBranchLogs = execSync(`git log ${otherBranch} -n ${LIMIT} --pretty=format:"${FORMAT}"`, {
        cwd: targetDir,
        encoding: "utf-8"
    });

    const otherBranchCommits = otherBranchLogs.split('\n').reduce((map, commitInfo) => {
        const [hash, message] = commitInfo.split(SEPARATOR);
        map[hash] = message
        return map
    }, {})

    const uncommits = {}
    for (let commitHash of Object.keys(otherBranchCommits)) {
        if (!Object.keys(masterBranchCommits).includes(commitHash)) {
            uncommits[commitHash] = otherBranchCommits[commitHash]
        }
    }

    console.log(uncommits)
}

main()
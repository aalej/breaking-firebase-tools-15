# Testing for breaking changes in Firebase Tools 15

## Status Meaning

skipped - did not test since this does not introduce any meaningful change

ongoing - currently being worked on

has_bug - has a bug

pending - temporarily skipped, but will need to take look

working - change introduces no bugs

## Commits in `next` not in `master`

Run `node ./git-commit-differ.js ABSOLUTE_PATH_TO_FIREBASE_TOOLS_GIT_CLONE master next`

```json
{
  "7b35263a8d3df2338d1fe6dba94a1640f22ce229$": "Update version in server.json",
  "0ca522b010ca47451b038aacc28214298d43cf27$": "format",
  "21304d547733c8f98909375d164d6ecb0d824488$": "Fix test broken by merge conflict",
  "df9efa2cdf6470b148a5b1582a042ef3d5175046$": "Merging in master",
  "54e82d20bd971080cd861bf729bf601f5618c2ee$": "Update Firestore Emulator to v1.20.2 (#9565)",
  "7b1712868002811fd892630720d7c2afb8d27954$": "feat(dataconnect): Update dataconnect:_ commands to use flags for --service & --location (#9312)",
  "bf3307375475aab7bc29c2dd12a504bf2fce6b30$": " feat: remove obsolete parseTriggers fallback (#9521)",
  "0df2301bb2a7ffef317af9798164f3964ef2cb7c$": "BREAKING: Enforce strict timeout validation for functions (#9540)",
  "4a7f9e5805f8505843ed913bfbf34e0e7cfe34bd$": "Lazy load commands (#9519)",
  "44a6c9f3648590bbc52093f24893ec90a84e0e88$": "Merging in master",
  "f4a1621376d8959d8ea02a9efc70f5adc95b94ca$": "Remove --open-sesame and --close-sesame (#9532)",
  "df7d464ae61cd92eec20900716708812968662c5$": "Stop following symlinks when archiving directories (#9284)",
  "8960b47d806340e8056604132c31456c5c466775$": "Merging in master",
  "5fe4498622765211aa4e9b2d3adb623479e045f2$": "Merging in master",
  "74d96f7e91e71e702e5ac0ef9c32b3c8a34198f9$": "Removing support for .bolt rules (#9339)",
  "2ef8874ff4ee93b0752b2ee0013f834aede686d6$": "Break java (#9451)",
  "71332efb65111218a76d067a794cf518a73da33e$": "feat(firestore): return listBackupsResponse from firestore:backups:list --json (#9392)",
  "014f3232274355cda57c5ec52d354d53b3895e4e$": "BREAKING: Rewrite functions:config:export command (#9341)",
  "184d210eff6a8c4cc0cbd16ee51199894bb29b14$": "BREAKING: hide functions:config:_ commands by default (#9340)",
  "80a7aeb52ca4088e6be5ec01c1e5746e40cabd2f$": "BREAKING: clean up monkey patching in functions emulator runtime (#9402)",
  "99037378addf9e1d702b2bb12f61f38d9631bf62$": "Update next to match master (#9313)"
}
```

## Testing

### 7b35263a8d3df2338d1fe6dba94a1640f22ce229 - skipped

Update version in server.json

### 0ca522b010ca47451b038aacc28214298d43cf27 - skipped

format

### 21304d547733c8f98909375d164d6ecb0d824488 - skipped

Fix test broken by merge conflict

### df9efa2cdf6470b148a5b1582a042ef3d5175046 - skipped

Merging in master

### 54e82d20bd971080cd861bf729bf601f5618c2ee - pending

PR - https://github.com/firebase/firebase-tools/pull/9565

Update Firestore Emulator to v1.20.2 (#9565)

### 7b1712868002811fd892630720d7c2afb8d27954 - working

feat(dataconnect): Update dataconnect:\_ commands to use flags for --service & --location (#9312)

PR - https://github.com/firebase/firebase-tools/pull/9312

this affects `dataconnect:sql:*` commands

dataconnect:sql:migrate

```
(OnFire) > dataconnect:sql:migrate --help
Usage: firebase dataconnect:sql:migrate [options]

migrate your CloudSQL database's schema to match your local Data Connect schema

Options:
  --service <serviceId>  the serviceId of the Data Connect service
  --location <location>  the location of the Data Connect service. Only needed if service ID is used in multiple locations.
  -f, --force            execute any required database changes without prompting
  -h, --help             display help for command
```

dataconnect:sql:diff

```
(OnFire) > dataconnect:sql:diff --help
Usage: firebase dataconnect:sql:diff [options]

display the differences between the local Data Connect schema and your CloudSQL database's schema

Options:
  --service <serviceId>  the serviceId of the Data Connect service
  --location <location>  the location of the Data Connect service. Only needed if service ID is used in multiple locations.
  -h, --help             display help for command

```

dataconnect:sdk:generate

```
(OnFire) > dataconnect:sdk:generate --help
Usage: firebase dataconnect:sdk:generate [options]

generate typed SDKs to use Data Connect in your apps

Options:
  --service <serviceId>  the serviceId of the Data Connect service. If not provided, generates SDKs for all services.
  --location <location>  the location of the Data Connect service. Only needed if service ID is used in multiple locations.
  --watch                watch for changes to your connector GQL files and regenerate your SDKs when updates occur
  -h, --help             display help for command
```

dataconnect:sql:grant

```
(OnFire) > dataconnect:sql:grant --help
Usage: firebase dataconnect:sql:grant [options]

grants the SQL role <role> to the provided user or service account <email>

Options:
  -R, --role <role>      The SQL role to grant. One of: owner, writer, or reader.
  -E, --email <email>    The email of the user or service account we would like to grant the role to.
  --service <serviceId>  the serviceId of the Data Connect service
  --location <location>  the location of the Data Connect service. Only needed if service ID is used in multiple locations.
  -h, --help             display help for command
```

dataconnect:sql:setup

```
(OnFire) > dataconnect:sql:setup --help
Usage: firebase dataconnect:sql:setup [options]

set up your CloudSQL database

Options:
  --service <serviceId>  the serviceId of the Data Connect service
  --location <location>  the location of the Data Connect service. Only needed if service ID is used in multiple locations.
  -h, --help             display help for command
```

dataconnect:sql:shell

```
(OnFire) > dataconnect:sql:shell --help
Usage: firebase dataconnect:sql:shell [options]

start a shell connected directly to your Data Connect service's linked CloudSQL instance

Options:
  --service <serviceId>  the serviceId of the Data Connect service
  --location <location>  the location of the Data Connect service. Only needed if service ID is used in multiple locations.
  -h, --help             display help for command
```

### bf3307375475aab7bc29c2dd12a504bf2fce6b30 - working

feat: remove obsolete parseTriggers fallback (#9521)

<details>
  <summary>using `firebase-functions@3.20.0`</summary>

```

```

</details>

<details>
  <summary>using `firebase-functions@3.19.0`</summary>

```
functions@ /Users/alejandromarco/Desktop/firebase-tools/breaking-firebase-tools-15/bf3307375475aab7bc29c2dd12a504bf2fce6b30/functions
└── firebase-functions@3.19.0

alejandromarco-macbookpro2:functions alejandromarco$ firebase deploy

=== Deploying to 'PROJECT_ID'...

i  deploying functions
i  functions: preparing codebase default for deployment
i  functions: ensuring required API cloudfunctions.googleapis.com is enabled...
i  functions: ensuring required API cloudbuild.googleapis.com is enabled...
i  artifactregistry: ensuring required API artifactregistry.googleapis.com is enabled...
⚠  functions: You must have a firebase-functions version that is at least 3.20.0. Please run npm i --save firebase-functions@latest in the functions folder.
⚠  functions: package.json indicates an outdated version of firebase-functions. Please upgrade using npm install --save firebase-functions@latest in your functions directory.
⚠  functions: Please note that there will be breaking changes when you upgrade.
i  functions: Loading and analyzing source code for codebase default to determine what to deploy

Error: You are using an old version of firebase-functions SDK (3.19.0). Please update firebase-functions SDK to >=3.20.0
```

</details>

### 0df2301bb2a7ffef317af9798164f3964ef2cb7c - working

BREAKING: Enforce strict timeout validation for functions (#9540)

Change enforces the ff:

- v2 http function = 3600
  - OK
- v2 task queue functions max timeout = 1800
  - OK
- v2 scheduled functions max timeout = 1800
  - OK
- v2 event triggered functions max timeout = 540
  - OK
- v1 functions max timeout = 540
  - BUG?: The error seems to be caught early on in the firebase-functions sdk
  - IMO, not really a bug since we're still cathing the error

<details>
  <summary>v2 http function = 3600</summary>

```js
const { onRequest } = require("firebase-functions/https");

exports.v2OnRequest = onRequest(
  {
    timeoutSeconds: 3601,
  },
  (req, res) => {
    res.send("Hello world!");
  }
);
```

fails with

```
Error: The following functions have timeouts that exceed the maximum allowed for their trigger type:

        v2-functions:v2OnRequest(us-central1): 3601s (limit: 3600s)
```

</details>

<details>
  <summary>v2 task queue functions max timeout = 1800</summary>

```js
const { onTaskDispatched } = require("firebase-functions/tasks");

exports.v2OnTaskDispatched = onTaskDispatched(
  {
    timeoutSeconds: 1801,
  },
  async (req) => {}
);
```

fails with

```
Error: The following functions have timeouts that exceed the maximum allowed for their trigger type:

        v2-functions:v2OnTaskDispatched(us-central1): 1801s (limit: 1800s)
```

</details>

<details>
  <summary>v2 scheduled functions max timeout = 1800</summary>

```js
const { onSchedule } = require("firebase-functions/scheduler");

exports.v2OnSchedule = onSchedule(
  {
    schedule: "every day 00:00",
    timeoutSeconds: 1801,
  },
  (event) => {
    console.log("--- event data");
    console.log(event.params.docId);
    console.log(event.data.data());
  }
);
```

fails with

```
Error: The following functions have timeouts that exceed the maximum allowed for their trigger type:

        v2-functions:v2OnSchedule(us-central1): 1801s (limit: 1800s)
```

</details>

<details>
  <summary>v2 event triggered functions max timeout = 540</summary>

```js
const { onDocumentCreated } = require("firebase-functions/firestore");

exports.v2FirestoreonDocumentCreated = onDocumentCreated(
  {
    document: "test_col/{docId}",
    timeoutSeconds: 541,
  },
  (event) => {
    console.log("--- event data");
    console.log(event.params.docId);
    console.log(event.data.data());
  }
);
```

fails with

```
Error: The following functions have timeouts that exceed the maximum allowed for their trigger type:

        v2-functions:v2FirestoreonDocumentCreated(us-central1): 541s (limit: 540s)
```

</details>

<details>
  <summary>v1 functions max timeout = 540</summary>

```js
const functions = require("firebase-functions/v1");
const logger = require("firebase-functions/logger");

exports.v1HttpFailTimeout = functions
  .runWith({
    timeoutSeconds: 541,
  })
  .https.onRequest((request, response) => {
    logger.info("Hello logs!", { structuredData: true });
    response.send("Hello from Firebase!");
  });
```

fails with

```
Error: TimeoutSeconds must be between 0 and 540
```

</details>

### 4a7f9e5805f8505843ed913bfbf34e0e7cfe34bd - has_bug

Lazy load commands (#9519)

PR - https://github.com/firebase/firebase-tools/pull/9519

<details>
  <summary>created a simple script to test if commands are being loaded </summary>

```

./command.test.js (211.493 s)
Test
✓ should be succeed with valid command: appdistribution:distribute (1683 ms)
✓ should be succeed with valid command: appdistribution:testers:list (2007 ms)
✓ should be succeed with valid command: appdistribution:testers:add (1991 ms)
✓ should be succeed with valid command: appdistribution:testers:remove (1908 ms)
✓ should be succeed with valid command: appdistribution:groups:list (2014 ms)
✓ should be succeed with valid command: appdistribution:groups:create (1109 ms)
✓ should be succeed with valid command: appdistribution:groups:delete (1293 ms)
✓ should be succeed with valid command: appdistribution:testcases:export (1155 ms)
✓ should be succeed with valid command: appdistribution:testcases:import (1056 ms)
✓ should be succeed with valid command: apps:create (1864 ms)
✓ should be succeed with valid command: apps:list (1824 ms)
✓ should be succeed with valid command: apps:init (1844 ms)
✓ should be succeed with valid command: apps:sdkconfig (1803 ms)
✓ should be succeed with valid command: apps:android:sha:list (1020 ms)
✓ should be succeed with valid command: apps:android:sha:create (1069 ms)
✓ should be succeed with valid command: apps:android:sha:delete (987 ms)
✓ should be succeed with valid command: auth:export (1293 ms)
✓ should be succeed with valid command: auth:import (1294 ms)
✓ should be succeed with valid command: crashlytics:symbols:upload (979 ms)
✓ should be succeed with valid command: crashlytics:mappingfile:generateid (1278 ms)
✓ should be succeed with valid command: crashlytics:mappingfile:upload (1014 ms)
✓ should be succeed with valid command: database:get (1023 ms)
✓ should be succeed with valid command: database:import (989 ms)
✓ should be succeed with valid command: database:instances:create (991 ms)
✓ should be succeed with valid command: database:instances:list (1284 ms)
✓ should be succeed with valid command: database:profile (1307 ms)
✓ should be succeed with valid command: database:push (988 ms)
✓ should be succeed with valid command: database:remove (1044 ms)
✓ should be succeed with valid command: database:set (1015 ms)
✓ should be succeed with valid command: database:settings:get (964 ms)
✓ should be succeed with valid command: database:settings:set (973 ms)
✓ should be succeed with valid command: database:update (986 ms)
✓ should be succeed with valid command: deploy (1249 ms)
✓ should be succeed with valid command: emulators:exec (992 ms)
✓ should be succeed with valid command: emulators:export (1096 ms)
✓ should be succeed with valid command: emulators:start (2024 ms)
✓ should be succeed with valid command: experiments:list (1027 ms)
✓ should be succeed with valid command: experiments:describe (987 ms)
✓ should be succeed with valid command: experiments:enable (1030 ms)
✓ should be succeed with valid command: experiments:disable (1047 ms)
✓ should be succeed with valid command: ext (1022 ms)
✓ should be succeed with valid command: ext:configure (1013 ms)
✓ should be succeed with valid command: ext:info (1028 ms)
✓ should be succeed with valid command: ext:export (1293 ms)
✓ should be succeed with valid command: ext:install (1290 ms)
✓ should be succeed with valid command: ext:list (1253 ms)
✓ should be succeed with valid command: ext:uninstall (1001 ms)
✓ should be succeed with valid command: ext:update (1016 ms)
✓ should be succeed with valid command: ext:sdk:install (971 ms)
✓ should be succeed with valid command: ext:dev:init (2023 ms)
✓ should be succeed with valid command: ext:dev:list (1023 ms)
✓ should be succeed with valid command: ext:dev:register (1258 ms)
✓ should be succeed with valid command: ext:dev:deprecate (1001 ms)
✓ should be succeed with valid command: ext:dev:undeprecate (976 ms)
✓ should be succeed with valid command: ext:dev:upload (965 ms)
✓ should be succeed with valid command: ext:dev:usage (997 ms)
✓ should be succeed with valid command: firestore:delete (1233 ms)
✓ should be succeed with valid command: firestore:bulkdelete (1280 ms)
✓ should be succeed with valid command: firestore:indexes (1263 ms)
✓ should be succeed with valid command: firestore:locations (1332 ms)
✓ should be succeed with valid command: firestore:operations:cancel (1005 ms)
✓ should be succeed with valid command: firestore:operations:describe (1014 ms)
✓ should be succeed with valid command: firestore:operations:list (1278 ms)
✓ should be succeed with valid command: firestore:databases:list (1292 ms)
✓ should be succeed with valid command: firestore:databases:get (1270 ms)
✓ should be succeed with valid command: firestore:databases:create (992 ms)
✓ should be succeed with valid command: firestore:databases:update (1011 ms)
✓ should be succeed with valid command: firestore:databases:delete (998 ms)
✓ should be succeed with valid command: firestore:databases:restore (1292 ms)
✓ should be succeed with valid command: firestore:databases:clone (1032 ms)
✓ should be succeed with valid command: firestore:backups:list (1279 ms)
✓ should be succeed with valid command: firestore:backups:get (1039 ms)
✓ should be succeed with valid command: firestore:backups:delete (1026 ms)
✓ should be succeed with valid command: firestore:backups:schedules:list (1265 ms)
✓ should be succeed with valid command: firestore:backups:schedules:create (1307 ms)
✓ should be succeed with valid command: firestore:backups:schedules:update (988 ms)
✓ should be succeed with valid command: firestore:backups:schedules:delete (1011 ms)
✓ should be succeed with valid command: functions:config:clone (1350 ms)
✓ should be succeed with valid command: functions:config:export (2016 ms)
✓ should be succeed with valid command: functions:config:get (1449 ms)
✓ should be succeed with valid command: functions:config:set (1300 ms)
✓ should be succeed with valid command: functions:config:unset (1282 ms)
✓ should be succeed with valid command: functions:delete (1366 ms)
✓ should be succeed with valid command: functions:log (1284 ms)
✓ should be succeed with valid command: functions:shell (1250 ms)
✓ should be succeed with valid command: functions:list (1321 ms)
✓ should be succeed with valid command: functions:deletegcfartifacts (1293 ms)
✓ should be succeed with valid command: functions:secrets:access (1036 ms)
✓ should be succeed with valid command: functions:secrets:destroy (1012 ms)
✓ should be succeed with valid command: functions:secrets:get (991 ms)
✓ should be succeed with valid command: functions:secrets:describe (1024 ms)
✓ should be succeed with valid command: functions:secrets:prune (2023 ms)
✓ should be succeed with valid command: functions:secrets:set (1031 ms)
✓ should be succeed with valid command: functions:artifacts:setpolicy (1905 ms)
✓ should be succeed with valid command: help (1010 ms)
✓ should be succeed with valid command: hosting:channel:create (1285 ms)
✓ should be succeed with valid command: hosting:channel:delete (986 ms)
✓ should be succeed with valid command: hosting:channel:deploy (1229 ms)
✓ should be succeed with valid command: hosting:channel:list (1280 ms)
✓ should be succeed with valid command: hosting:channel:open (1303 ms)
✓ should be succeed with valid command: hosting:clone (994 ms)
✓ should be succeed with valid command: hosting:disable (1297 ms)
✓ should be succeed with valid command: hosting:sites:create (1296 ms)
✓ should be succeed with valid command: hosting:sites:delete (995 ms)
✓ should be succeed with valid command: hosting:sites:get (1009 ms)
✓ should be succeed with valid command: hosting:sites:list (1262 ms)
✓ should be succeed with valid command: init (2023 ms)
✓ should be succeed with valid command: apphosting:backends:list (2013 ms)
✓ should be succeed with valid command: apphosting:backends:create (1830 ms)
✓ should be succeed with valid command: apphosting:backends:get (1011 ms)
✓ should be succeed with valid command: apphosting:backends:delete (945 ms)
✓ should be succeed with valid command: apphosting:secrets:set (994 ms)
✓ should be succeed with valid command: apphosting:secrets:grantaccess (1005 ms)
✓ should be succeed with valid command: apphosting:secrets:describe (1083 ms)
✓ should be succeed with valid command: apphosting:secrets:access (992 ms)
✓ should be succeed with valid command: apphosting:rollouts:create (970 ms)
✓ should be succeed with valid command: login (1277 ms)
✓ should be succeed with valid command: login:add (1273 ms)
✓ should be succeed with valid command: login:ci (1331 ms)
✓ should be succeed with valid command: login:list (995 ms)
✓ should be succeed with valid command: login:use (1002 ms)
✓ should be succeed with valid command: logout (1011 ms)
✓ should be succeed with valid command: mcp (2016 ms)
✓ should be succeed with valid command: open (1282 ms)
✓ should be succeed with valid command: projects:addfirebase (2014 ms)
✓ should be succeed with valid command: projects:create (2022 ms)
✓ should be succeed with valid command: projects:list (2027 ms)
✓ should be succeed with valid command: remoteconfig:get (1839 ms)
✓ should be succeed with valid command: remoteconfig:rollback (1903 ms)
✓ should be succeed with valid command: remoteconfig:versions:list (1908 ms)
✓ should be succeed with valid command: remoteconfig:rollouts:get (1052 ms)
✓ should be succeed with valid command: remoteconfig:rollouts:list (1941 ms)
✓ should be succeed with valid command: remoteconfig:rollouts:delete (1182 ms)
✓ should be succeed with valid command: remoteconfig:experiments:get (1126 ms)
✓ should be succeed with valid command: remoteconfig:experiments:list (1979 ms)
✓ should be succeed with valid command: remoteconfig:experiments:delete (1133 ms)
✓ should be succeed with valid command: serve (1431 ms)
✓ should be succeed with valid command: setup:emulators:database (2026 ms)
✓ should be succeed with valid command: setup:emulators:firestore (2011 ms)
✓ should be succeed with valid command: setup:emulators:pubsub (2010 ms)
✓ should be succeed with valid command: setup:emulators:storage (2014 ms)
✓ should be succeed with valid command: setup:emulators:ui (1945 ms)
✓ should be succeed with valid command: setup:emulators:dataconnect (2014 ms)
✓ should be succeed with valid command: dataconnect:execute (1317 ms)
✓ should be succeed with valid command: dataconnect:services:list (1321 ms)
✓ should be succeed with valid command: dataconnect:sql:diff (2023 ms)
✓ should be succeed with valid command: dataconnect:sql:setup (1874 ms)
✓ should be succeed with valid command: dataconnect:sql:migrate (1859 ms)
✓ should be succeed with valid command: dataconnect:sql:grant (1880 ms)
✓ should be succeed with valid command: dataconnect:sql:shell (1887 ms)
✓ should be succeed with valid command: dataconnect:sdk:generate (1262 ms)
✓ should be succeed with valid command: target (1339 ms)
✓ should be succeed with valid command: target:apply (986 ms)
✓ should be succeed with valid command: target:clear (964 ms)
✓ should be succeed with valid command: target:remove (983 ms)
✓ should be succeed with valid command: use (1935 ms)
✓ should be error with fake command: inits (1071 ms)
✓ should be error with fake command: noway (1039 ms)
✓ should be error with fake command: thisisfake (1091 ms)
✓ should be error with fake command: iseedeadpeople (1005 ms)

Test Suites: 1 passed, 1 total
Tests: 160 passed, 160 total
Snapshots: 0 total
Time: 211.537 s, estimated 214 s
Ran all test suites matching command.test.js.

```

</details>

### 44a6c9f3648590bbc52093f24893ec90a84e0e88 - skipped

Merging in master

### f4a1621376d8959d8ea02a9efc70f5adc95b94ca - working

Remove --open-sesame and --close-sesame (#9532)

<details>
  <summary>manual testing (OK) </summary>

```
$ firebase --open-sesame webframeworks
Error: --open-sesame is not a Firebase command
$ firebase --close-sesame webframeworks
Error: --close-sesame is not a Firebase command
```

</details>

<details>
  <summary>script testing (OK) </summary>

```
 PASS  ./missing-sesame.test.js
  Test
    ✓ shoud not find sesame command: --open-sesame (394 ms)
    ✓ shoud not find sesame command: --close-sesame (284 ms)
    ✓ should be find experiment command: experiments:enable (277 ms)
    ✓ should be find experiment command: experiments:disable (270 ms)

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
Snapshots:   0 total
Time:        1.373 s, estimated 2 s
Ran all test suites matching missing-sesame.test.js
```

</details>

### df7d464ae61cd92eec20900716708812968662c5 - pending

Stop following symlinks when archiving directories (#9284)

### 8960b47d806340e8056604132c31456c5c466775 - skipped

Merging in master

### 5fe4498622765211aa4e9b2d3adb623479e045f2 - skipped

Merging in master

### 74d96f7e91e71e702e5ac0ef9c32b3c8a34198f9 - pending

Removing support for .bolt rules (#9339)

### 2ef8874ff4ee93b0752b2ee0013f834aede686d6 - working

Break java (#9451)

This drops support for Java < 21

<details>
  <summary>error on java < 21 (OK used java 20)</summary>

```
$ java --version
openjdk 20.0.2 2023-07-18
OpenJDK Runtime Environment Temurin-20.0.2+9 (build 20.0.2+9)
OpenJDK 64-Bit Server VM Temurin-20.0.2+9 (build 20.0.2+9, mixed mode, sharing)
$ firebase emulators:start
i  emulators: Shutting down emulators.

Error: firebase-tools no longer supports Java version before 21. Please install a JDK at version 21 or above to get a compatible runtime.
```

</details>

<details>
  <summary>runs on java >= 21 (OK used java 21)</summary>

```
$ java --version
openjdk 21.0.1 2023-10-17 LTS
OpenJDK Runtime Environment Temurin-21.0.1+12 (build 21.0.1+12-LTS)
OpenJDK 64-Bit Server VM Temurin-21.0.1+12 (build 21.0.1+12-LTS, mixed mode, sharing)
$ firebase emulators:start --only firestore
i  emulators: Starting emulators: firestore
⚠  logging: Error when trying to check port 4500 on ::1: Error: listen EADDRNOTAVAIL: address not available ::1:4500
⚠  logging: Port 4500 is available on 127.0.0.1 but not ::1. This may cause issues with some clients.
⚠  logging: If you encounter connectivity issues, consider switching to a different port or explicitly specifying "host": "<ip address>" instead of hostname in firebase.json
i  firestore: Firestore Emulator logging to firestore-debug.log
✔  firestore: Firestore Emulator UI websocket is running on 9150.

┌─────────────────────────────────────────────────────────────┐
│ ✔  All emulators ready! It is now safe to connect your app. │
│ i  View Emulator UI at http://127.0.0.1:4000/               │
└─────────────────────────────────────────────────────────────┘

┌───────────┬──────────────┬─────────────────────────────────┐
│ Emulator  │ Host:Port    │ View in Emulator UI             │
├───────────┼──────────────┼─────────────────────────────────┤
│ Firestore │ 0.0.0.0:8080 │ http://127.0.0.1:4000/firestore │
└───────────┴──────────────┴─────────────────────────────────┘
  Emulator Hub host: 127.0.0.1 port: 4400
  Other reserved ports: 4500, 9150

Issues? Report them at https://github.com/firebase/firebase-tools/issues and attach the *-debug.log files.

```

</details>

<details>
  <summary>Basic Test read/write</summary>

```
$ npm run test

> 2ef8874ff4ee93b0752b2ee0013f834aede686d6@1.0.0 test
> firebase emulators:exec --only firestore "npx mocha test/firestore.spec.js --timeout 10000"

i  emulators: Starting emulators: firestore
i  emulators: Detected demo project ID "demo-project", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail.
i  firestore: downloading cloud-firestore-emulator-v1.20.2.jar...
Progress: ==================================================================================================================================================> (100% of 124MB)
i  firestore: Removing outdated emulator files: cloud-firestore-emulator-v1.19.8.jar
i  firestore: Firestore Emulator logging to firestore-debug.log
✔  firestore: Firestore Emulator UI websocket is running on 9150.
i  Running script: npx mocha test/firestore.spec.js --timeout 10000


  Firestore Basic Tests
    Basic Rules & Writes
[2025-12-05T20:58:18.753Z]  @firebase/firestore: Firestore (12.6.0): GrpcConnection RPC 'Write' stream 0x3b27d74f error. Code: 7 Message: 7 PERMISSION_DENIED:
false for 'create' @ L6, false for 'update' @ L6
      ✔ should prevent unauthorized writes (191ms)
      ✔ should allow authorized writes (41ms)
    Reads
      ✔ should prevent unauthorized reads (49ms)
      ✔ should allow authorized reads and verify data
    Queries
      ✔ should perform queries correctly (74ms)


  5 passing (883ms)

✔  Script exited successfully (code 0)
i  emulators: Shutting down emulators.
i  firestore: Stopping Firestore Emulator
i  hub: Stopping emulator hub
i  logging: Stopping Logging Emulator
```

</details>

### 71332efb65111218a76d067a794cf518a73da33e - working

feat(firestore): return listBackupsResponse from firestore:backups:list --json (#9392)

```
$ firebase firestore:backups:list --project demo-project --json
{
  "status": "success",
  "result": {
    "backups": [
      {
        "name": "projects/demo-project/locations/nam5/backups/a2839e19-1e45-4eca-b1b9-f01f96bba7ce",
        "database": "projects/demo-project/databases/(default)",
        "snapshotTime": "2025-12-08T20:59:39.761232Z",
        "expireTime": "2025-12-11T20:59:39.761232Z",
        "databaseUid": "[REDACTED]",
        "state": "READY"
      }
    ]
  }
}
```

### 014f3232274355cda57c5ec52d354d53b3895e4e - pending

BREAKING: Rewrite functions:config:export command (#9341)

### 184d210eff6a8c4cc0cbd16ee51199894bb29b14 - working

BREAKING: hide functions:config:\_ commands by default (#9340)

commands hidden behind the `legacyRuntimeConfigCommands`

- "functions:config:clone"
- "functions:config:set"
- "functions:config:unset"

commands still exposed

- "functions:config:get"
- "functions:config:export"

<details>
  <summary>Experiment disabled(OK)</summary>

functions:config:clone

```
$ firebase functions:config:clone

Error: DEPRECATION NOTICE: Action required before March 2026
```

functions:config:set

```
$ firebase functions:config:set

Error: DEPRECATION NOTICE: Action required before March 2026
```

functions:config:unset

```
$ firebase functions:config:unset

Error: DEPRECATION NOTICE: Action required before March 2026
```

```
$ firebase functions:config:get

Error: No currently active project.
```

test script

```
./disabled-experiment.test.js
  Test
    ✓ should show deprecation notice with legacyRuntimeConfigCommands disabled: functions:config:clone (553 ms)
    ✓ should show deprecation notice with legacyRuntimeConfigCommands disabled: functions:config:set (548 ms)
    ✓ should show deprecation notice with legacyRuntimeConfigCommands disabled: functions:config:unset (575 ms)
```

</details>

<details>
  <summary>Experiment enabled(OK)</summary>

functions:config:clone

```
$ firebase functions:config:clone

Error: No currently active project.
```

functions:config:set

```
$ firebase functions:config:set

Error: No currently active project.
```

functions:config:unset

```
firebase functions:config:unset

Error: No currently active project.
```

test script

```
./enabled-experiment.test.js
  Test
    ✓ should show no active project error with legacyRuntimeConfigCommands enabled: functions:config:clone (556 ms)
    ✓ should show no active project error with legacyRuntimeConfigCommands enabled: functions:config:set (568 ms)
    ✓ should show no active project error with legacyRuntimeConfigCommands enabled: functions:config:unset (568 ms)
```

</details>

### 80a7aeb52ca4088e6be5ec01c1e5746e40cabd2f - pending

BREAKING: clean up monkey patching in functions emulator runtime (#9402)

- Increased minimum functions version to 3.16

### 99037378addf9e1d702b2bb12f61f38d9631bf62 - skipped

Update next to match master (#9313)

## Notes

### 4a7f9e5805f8505843ed913bfbf34e0e7cfe34bd

some commands aren't being loaded

```
$ firebase appdistribution:testers:remove
Error: appdistribution:testers:remove is not a Firebase command
$ firebase auth:import
Error: auth:import is not a Firebase command
```

Listing all the Firebase Commands no longer works since the commands are lazy loaded

```
const commands = require("/Users/PATH/firebase-tools").cli.commands;
console.log(commands.map((d => d["_name"])))
```

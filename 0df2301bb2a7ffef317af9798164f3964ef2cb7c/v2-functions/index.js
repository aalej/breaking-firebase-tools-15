const { onRequest } = require("firebase-functions/https");

exports.v2OnRequest = onRequest(
    {
        timeoutSeconds: 3601
    }, (req, res) => {
        res.send("Hello world!")
    });

const crypto = require("crypto");

function base64URLEncode(buffer) {

    return buffer
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=/g, "");

}

function sha256(buffer) {

    return crypto
        .createHash("sha256")
        .update(buffer)
        .digest();

}

function generatePKCE() {

    const verifier = base64URLEncode(
        crypto.randomBytes(64)
    );

    const challenge = base64URLEncode(
        sha256(verifier)
    );

    const state = crypto.randomBytes(16).toString("hex");

    return {

        verifier,

        challenge,

        state

    };

}

module.exports = {

    generatePKCE

};
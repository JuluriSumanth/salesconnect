const axios = require("axios");
const { generatePKCE } = require("../utils/pkce");
const config = require("../config/salesforce");

function getLoginUrl(req) {
    const pkce = generatePKCE();

    req.session.codeVerifier = pkce.verifier;
    req.session.oauthState = pkce.state;

    const params = new URLSearchParams({
        response_type: "code",
        client_id: config.clientId,
        redirect_uri: config.redirectUri,
        scope: config.scopes.join(" "),
        code_challenge: pkce.challenge,
        code_challenge_method: "S256",
        state: pkce.state
    });

    return `${config.loginUrl}/services/oauth2/authorize?${params.toString()}`;
}

async function exchangeCode(req, code, state) {

    if (state !== req.session.oauthState) {
        throw new Error("Invalid OAuth State");
    }

    const response = await axios.post(
        `${config.loginUrl}/services/oauth2/token`,
        new URLSearchParams({
            grant_type: "authorization_code",
            client_id: config.clientId,
            client_secret: config.clientSecret,
            redirect_uri: config.redirectUri,
            code: code,
            code_verifier: req.session.codeVerifier
        }),
        {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            }
        }
    );

    return response.data;
}

module.exports = {
    getLoginUrl,
    exchangeCode
};
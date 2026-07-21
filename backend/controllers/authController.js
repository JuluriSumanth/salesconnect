const authService = require("../services/authService");

exports.login = (req, res) => {
    res.redirect(authService.getLoginUrl(req));
};

exports.callback = async (req, res) => {

    try {

        const token = await authService.exchangeCode(
            req,
            req.query.code,
            req.query.state
        );

        req.session.accessToken = token.access_token;
        req.session.refreshToken = token.refresh_token;
        req.session.instanceUrl = token.instance_url;

        req.session.accessToken = token.access_token;
req.session.refreshToken = token.refresh_token;
req.session.instanceUrl = token.instance_url;

res.redirect("/dashboard.html");

    } catch (err) {

        console.error(err.response?.data || err);

        res.status(500).json(
            err.response?.data || err.message
        );
    }

};
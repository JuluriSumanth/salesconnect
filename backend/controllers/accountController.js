const sf = require("../services/salesforceService");

exports.getAccounts = async (req, res) => {

    try {

        const result = await sf.query(

            req,

            `SELECT
                Id,
                Name,
                Type,
                Phone,
                Website,
                Industry
             FROM Account
             ORDER BY Name
             LIMIT 50`

        );

        res.json(result);

    }

    catch (err) {

        console.log(err.response?.data || err.message);

        res.status(500).json(
            err.response?.data || err.message
        );

    }

};
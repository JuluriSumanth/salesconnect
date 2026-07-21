const sf = require("../services/salesforceService");

exports.search = async (req, res) => {

    try {

        const result = await sf.lookup(

    req,

    req.query.object,

    req.query.field,

    req.query.search

);

        res.json(result);

    }

    catch (err) {

        console.log(err.response?.data || err.message);

        res.status(500).json(

            err.response?.data ||

            err.message

        );

    }

};
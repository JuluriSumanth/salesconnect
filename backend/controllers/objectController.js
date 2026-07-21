const sf = require("../services/salesforceService");

exports.getObjects = async (req, res) => {

    try {

        const result = await sf.getObjects(req);

        res.json(result);

    }

    catch (err) {

        console.log(err.response?.data || err.message);

        res.status(500).json(err.response?.data || err.message);

    }

};

exports.describeObject = async (req, res) => {

    try {

        const result = await sf.describe(

            req,

            req.params.objectName

        );

        res.json(result);

    }

    catch (err) {

        console.log(err.response?.data || err.message);

        res.status(500).json(err.response?.data || err.message);

    }

};
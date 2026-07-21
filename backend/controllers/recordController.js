const sf = require("../services/salesforceService");

exports.getRecords = async (req, res) => {

    try {

        const objectName = req.params.objectName;

        const result =
            await sf.getRecords(req, objectName);

        res.json(result);

    }

    catch (err) {

        console.log(err.response?.data || err.message);

        res.status(500).json(
            err.response?.data || err.message
        );

    }

};
exports.getRecord = async (req, res) => {

    console.log("Record API called");
    console.log("Object:", req.params.objectName);
    console.log("Record:", req.params.recordId);

    try {

        const result = await sf.getRecord(
            req,
            req.params.objectName,
            req.params.recordId
        );

        res.json(result);

    } catch(err){

        console.log(err.response?.data || err.message);

        res.status(500).json(
            err.response?.data || err.message
        );

    }

};
exports.updateRecord = async (req, res) => {

    try {

        await sf.updateRecord(

            req,

            req.params.objectName,

            req.params.recordId,

            req.body

        );

        res.json({

            success: true

        });

    }

    catch(err){

        console.log(err.response?.data || err.message);

        res.status(500).json(

            err.response?.data ||

            err.message

        );

    }

};

exports.createRecord = async (req, res) => {

    try {

        const result = await sf.createRecord(

            req,

            req.params.objectName,

            req.body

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

exports.describeObject = async (req,res)=>{

    try{

        const result =
            await sf.describe(

                req,

                req.params.objectName

            );

        res.json(result);

    }

    catch(err){

        console.log(err.response?.data || err.message);

        res.status(500).json(

            err.response?.data ||

            err.message

        );

    }

};
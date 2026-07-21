const axios = require("axios");

class SalesforceService {

    async query(req, soql) {

        const response = await axios.get(

            `${req.session.instanceUrl}/services/data/v64.0/query`,

            {

                headers: {

                    Authorization:
                        `Bearer ${req.session.accessToken}`

                },

                params: {

                    q: soql

                }

            }

        );

        return response.data;

    }

    async getObjects(req) {

        const response = await axios.get(

            `${req.session.instanceUrl}/services/data/v64.0/sobjects`,

            {

                headers: {

                    Authorization:
                        `Bearer ${req.session.accessToken}`

                }

            }

        );

        return response.data;

    }

    async describe(req, objectName) {

        const response = await axios.get(

            `${req.session.instanceUrl}/services/data/v64.0/sobjects/${objectName}/describe`,

            {

                headers: {

                    Authorization:
                        `Bearer ${req.session.accessToken}`

                }

            }

        );

        return response.data;

    }
async getRecords(req, objectName) {

    const describe = await this.describe(req, objectName);

    const fields = ["Id"];

    // Always include Name if available
    if (describe.fields.find(f => f.name === "Name"))
        fields.push("Name");

    // Lead
    if (describe.fields.find(f => f.name === "FirstName"))
        fields.push("FirstName");

    if (describe.fields.find(f => f.name === "LastName"))
        fields.push("LastName");

    // Common subtitle fields
    ["Type","Company","Status","StageName","Phone","Email"].forEach(field=>{

        if(describe.fields.find(f=>f.name===field))
            fields.push(field);

    });

    const soql = `
        SELECT ${fields.join(",")}
        FROM ${objectName}
        LIMIT 100
    `;

    return await this.query(req, soql);

}
async updateRecord(req, objectName, recordId, values){

    await axios.patch(

        `${req.session.instanceUrl}/services/data/v64.0/sobjects/${objectName}/${recordId}`,

        values,

        {

            headers:{

                Authorization:`Bearer ${req.session.accessToken}`,

                "Content-Type":"application/json"

            }

        }

    );

}
async getRecord(req, objectName, recordId) {

    // Metadata
    const describe = await this.describe(req, objectName);

    // Record values
    const response = await axios.get(

        `${req.session.instanceUrl}/services/data/v64.0/sobjects/${objectName}/${recordId}`,

        {
            headers: {
                Authorization: `Bearer ${req.session.accessToken}`
            }
        }

    );

    const record = response.data;

const fields = [];

for (const field of describe.fields) {

    let displayValue = record[field.name];

    // Resolve lookup display value
    if (field.type === "reference" && record[field.name]) {

        try {

            const targetObject = field.referenceTo[0];

            const lookup = await axios.get(

                `${req.session.instanceUrl}/services/data/v64.0/sobjects/${targetObject}/${record[field.name]}`,

                {
                    headers: {
                        Authorization: `Bearer ${req.session.accessToken}`
                    }
                }

            );

            if (lookup.data.Name) {

                displayValue = lookup.data.Name;

            } else if (lookup.data.FirstName || lookup.data.LastName) {

                displayValue =
                    `${lookup.data.FirstName || ""} ${lookup.data.LastName || ""}`.trim();

            }

        }
        catch (e) {

            displayValue = record[field.name];

        }

    }

    fields.push({

        apiName: field.name,

        label: field.label,

        type: field.type,

        value: record[field.name],

        displayValue,

        updateable: field.updateable,

        createable: field.createable,

        nillable: field.nillable,

        length: field.length,

        precision: field.precision,

        scale: field.scale,

        picklistValues: field.picklistValues,

        referenceTo: field.referenceTo

    });

}

    return {

        object: objectName,

        title:
            record.Name ||
            `${record.FirstName || ""} ${record.LastName || ""}`.trim(),

        subtitle:
            record.Type ||
            record.Status ||
            record.StageName,

        fields

    };

}
async createRecord(req, objectName, values){

    const response = await axios.post(

        `${req.session.instanceUrl}/services/data/v64.0/sobjects/${objectName}`,

        values,

        {

            headers:{

                Authorization:`Bearer ${req.session.accessToken}`,

                "Content-Type":"application/json"

            }

        }

    );

    return response.data;

}

async lookup(req, objectName, fieldName, search) {

    const describe = await this.describe(req, objectName);

    const field = describe.fields.find(

        f => f.name === fieldName

    );

    if (!field || field.type !== "reference") {

        throw new Error("Invalid lookup field.");

    }

    const targetObject = field.referenceTo[0];

    const targetDescribe = await this.describe(

        req,

        targetObject

    );

    let nameField = "Name";

    if (!targetDescribe.fields.find(f => f.name === "Name")) {

        if (targetDescribe.fields.find(f => f.name === "LastName")) {

            nameField = "LastName";

        }

    }

    const soql = `

        SELECT Id, ${nameField}

        FROM ${targetObject}

        WHERE ${nameField} LIKE '%${search}%'

        LIMIT 20

    `;

    const result = await this.query(req, soql);

    return {

        object: targetObject,

        nameField,

        records: result.records

    };

}

}

module.exports = new SalesforceService();
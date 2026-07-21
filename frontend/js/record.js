const params = new URLSearchParams(window.location.search);

const objectName = params.get("object");
const recordId = params.get("id");

const hiddenFields = [
    "attributes",
    "IsDeleted",
    "MasterRecordId",
    "SystemModstamp",
    "LastViewedDate",
    "LastReferencedDate"
];

const addressFields = [
    "BillingStreet",
    "BillingCity",
    "BillingState",
    "BillingPostalCode",
    "BillingCountry",

    "ShippingStreet",
    "ShippingCity",
    "ShippingState",
    "ShippingPostalCode",
    "ShippingCountry",

    "MailingStreet",
    "MailingCity",
    "MailingState",
    "MailingPostalCode",
    "MailingCountry"
];

const systemFields = [
    "Id",
    "CreatedDate",
    "CreatedById",
    "LastModifiedDate",
    "LastModifiedById",
    "OwnerId"
];

async function loadRecord() {

    try {

        const response =
            await fetch(`${CONFIG.API_URL}/records/${objectName}/${recordId}`);

        if (!response.ok)
            throw new Error("Unable to load record");

        const record =
            await response.json();

        render(record);

    }
    catch(err){

        console.error(err);

        document.getElementById("fields").innerHTML =
            `<h2>${err.message}</h2>`;

    }

}

function formatLabel(label){

    return label

        .replace(/__/g," ")

        .replace(/([a-z])([A-Z])/g,"$1 $2")

        .replace(/ Id$/,"");

}

function createField(label,value){

    if(value===null || value==="")
        return "";

    const fullWidth =
        String(value).length > 40 ? "full-width" : "";

    return `

        <div class="field-card ${fullWidth}">

            <div class="field-label">
                ${label}
            </div>

            <div class="field-value">
                ${value}
            </div>

        </div>

    `;

}
function editRecord(){

    location.href=
`edit.html?object=${objectName}&id=${recordId}`;

}
function render(data){

    document.getElementById("hero").innerHTML = `

<div class="hero">

    <div class="hero-header">

        <button class="hero-back"
                onclick="history.back()">
            ←
        </button>

        <button class="hero-edit"
                onclick="editRecord()">
            ✏ Edit
        </button>

    </div>

    <div class="hero-content">

        <div class="hero-title">

            ${data.title || ""}

        </div>

        <div class="hero-subtitle">

            ${data.subtitle || ""}

        </div>

    </div>

</div>

`;

    const fields =
        document.getElementById("fields");

    let html = "";

    let general = "";
    let address = "";
    let system = "";

    data.fields.forEach(field=>{

        if(field.value===null || field.value==="")
            return;

        const card = createField(

    field.label,

    field.displayValue ?? field.value

);

        if([
            "Id",
            "Created Date",
            "Created By ID",
            "Last Modified Date",
            "Last Modified By ID",
            "Owner ID"
        ].includes(field.label)){

            system += card;

        }

        else if(field.label.includes("Street")
             || field.label.includes("City")
             || field.label.includes("State")
             || field.label.includes("Postal")
             || field.label.includes("Country")){

            address += card;

        }

        else{

            general += card;

        }

    });
html += `
<div class="section-title">
    General
</div>

<div class="field-grid">
    ${general}
</div>
`;

if(address){

    html += `
    <div class="section-title">
        Address
    </div>

    <div class="field-grid">
        ${address}
    </div>
    `;

}

if(system){

    html += `
    <div class="section-title">
        System Information
    </div>

    <div class="field-grid">
        ${system}
    </div>
    `;

}

fields.innerHTML = html;

}

loadRecord();
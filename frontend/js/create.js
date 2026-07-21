const params = new URLSearchParams(location.search);

const objectName = params.get("object");

let metadata;
let layout;

async function load() {

    const [metaRes, layoutRes] = await Promise.all([

        fetch(`${CONFIG.API_URL}/objects/${objectName}`),

        fetch(`layouts/${objectName}.json`)

    ]);

    metadata = await metaRes.json();

    layout = await layoutRes.json();

    render();

}
function render() {

    const form = document.getElementById("createForm");

    form.innerHTML = "";

    layout.create.forEach(section => {

        form.innerHTML += `

            <div class="section-title">

                ${section.section}

            </div>

            <div class="field-grid"

                 id="${section.section.replace(/\s/g,'')}">

            </div>

        `;

        const grid = document.getElementById(

            section.section.replace(/\s/g,'')

        );

        section.fields.forEach(apiName => {

            const field = metadata.fields.find(

                f => f.name === apiName

            );

            if (!field) return;

            grid.innerHTML += createControl(field);

        });

    });

}
function createControl(field){

    let control = "";

    switch(field.type){

        case "textarea":

            control = `
                <textarea
                    id="${field.name}"
                    class="input"
                    rows="4">
                </textarea>
            `;
            break;

        case "boolean":

            control = `
                <input
                    id="${field.name}"
                    type="checkbox">
            `;
            break;

        case "date":

            control = `
                <input
                    id="${field.name}"
                    type="date"
                    class="input">
            `;
            break;

        case "datetime":

            control = `
                <input
                    id="${field.name}"
                    type="datetime-local"
                    class="input">
            `;
            break;

        case "email":

            control = `
                <input
                    id="${field.name}"
                    type="email"
                    class="input">
            `;
            break;

        case "phone":

            control = `
                <input
                    id="${field.name}"
                    type="tel"
                    class="input">
            `;
            break;

        case "url":

            control = `
                <input
                    id="${field.name}"
                    type="url"
                    class="input">
            `;
            break;

        case "currency":

        case "double":

        case "percent":

        case "int":

            control = `
                <input
                    id="${field.name}"
                    type="number"
                    class="input">
            `;
            break;

        case "picklist":

            control = `
                <select
                    id="${field.name}"
                    class="input">

                    <option value="">
                        Select...
                    </option>

                    ${field.picklistValues
                        .filter(p=>p.active)
                        .map(p=>
                            `<option value="${p.value}">
                                ${p.label}
                            </option>`
                        ).join("")}

                </select>
            `;
            break;

        case "reference":

    control = new SalesConnect.Lookup(field).render();

    break;

default:

            control = `
                <input
                    id="${field.name}"
                    type="text"
                    class="input">
            `;

    }

    return `

        <div class="field-card">

            <div class="field-label">

                ${field.label}

                ${field.nillable ? "" : "<span style='color:red'>*</span>"}

            </div>

            ${control}

        </div>

    `;

}
async function saveRecord(){

    const values = {};

    metadata.fields
        .filter(f => f.createable)
        .forEach(field => {

            const input = document.getElementById(field.name);

            if(input && input.value !== ""){

                if(field.type==="boolean"){

    values[field.name]=input.checked;

}
else{

    values[field.name]=input.value;

}

            }

        });

    const response = await fetch(`${CONFIG.API_URL}/records/${objectName}`,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(values)

    });

    const result = await response.json();

    if(result.success){

        location.href =
`record.html?object=${objectName}&id=${result.id}`;

    }
    else{

        alert(JSON.stringify(result));

    }

}
async function lookupSearch(fieldName){

    const display =
        document.getElementById(fieldName+"_display");

    const text = display.value;

    if(text.length < 2){

        document.getElementById(fieldName+"_results").style.display="none";

        return;

    }

    const response = await fetch(
`${CONFIG.API_URL}/lookups?object=${objectName}&field=${fieldName}&search=${encodeURIComponent(text)}`
);

    const data = await response.json();

    renderLookupResults(

        fieldName,

        data.records,

        data.nameField

    );

}
function renderLookupResults(fieldName, records, nameField) {

    console.log("Field:", fieldName);
    console.log("Records:", records);

    const div = document.getElementById(fieldName + "_results");

    console.log("Results div:", div);

    if (!div) {
        alert("Results div not found!");
        return;
    }

    div.innerHTML = "";

    records.forEach(record => {

        console.log("Adding:", record[nameField]);

        div.innerHTML += `
            <div class="lookup-item"
                 onclick="selectLookup(
                    '${fieldName}',
                    '${record.Id}',
                    '${record[nameField]}'
                 )">

                ${record[nameField]}

            </div>
        `;

    });

    console.log(div.innerHTML);

    div.style.display = "block";
}
function selectLookup(

    field,

    id,

    name

){

    document.getElementById(field).value=id;

    document.getElementById(field+"_display").value=name;

    document.getElementById(field+"_results").style.display="none";

}
load();
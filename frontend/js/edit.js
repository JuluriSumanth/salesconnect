const params = new URLSearchParams(location.search);

const objectName = params.get("object");
const recordId = params.get("id");

let currentRecord;

load();

async function load(){

    const response =
        await fetch(`${CONFIG.API_URL}/records/${objectName}/${recordId}`);

    const data =
        await response.json();

    currentRecord = data;

    render();

}

function render(){

    document.getElementById("hero").innerHTML = `

        <div class="hero">

            <button class="hero-back"
                    onclick="history.back()">

                ←

            </button>

            <div class="hero-content">

                <div class="hero-title">

                    ${currentRecord.title}

                </div>

                <div class="hero-subtitle">

                    ${currentRecord.subtitle || ""}

                </div>

            </div>

        </div>

    `;

    const form =
        document.getElementById("editForm");

    form.innerHTML = "";

    currentRecord.fields.forEach(field=>{

        if(!field.updateable)
            return;

        form.innerHTML += buildField(field);

    });

}

function buildField(field){

    switch(field.type){

        case "string":
        case "phone":
        case "email":
        case "url":

            return `

                <div class="field-card">

                    <div class="field-label">

                        ${field.label}

                    </div>

                    <input
                        class="input"
                        name="${field.apiName}"
                        value="${field.value || ""}">

                </div>

            `;

        case "textarea":

            return `

                <div class="field-card">

                    <div class="field-label">

                        ${field.label}

                    </div>

                    <textarea
                        class="textarea"
                        name="${field.apiName}">${field.value || ""}</textarea>

                </div>

            `;

        default:

            return "";

    }

}

async function saveRecord(){

    const values = {};

    document
        .querySelectorAll("#editForm input,#editForm textarea")
        .forEach(i=>{

            values[i.name]=i.value;

        });

    const response =
        await fetch(`${CONFIG.API_URL}/records/${objectName}/${recordId}`,{

                method:"PATCH",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify(values)

            }

        );

    if(response.ok){

        alert("Record Updated");

        location.href=
`record.html?object=${objectName}&id=${recordId}`;

    }

    else{

        alert("Update Failed");

    }

}
const objects = [

    {name:"Account",label:"Accounts",icon:"👤"},

    {name:"Contact",label:"Contacts",icon:"📇"},

    {name:"Lead",label:"Leads",icon:"🎯"},

    {name:"Opportunity",label:"Opportunities",icon:"💼"},

    {name:"Task",label:"Tasks",icon:"✅"},

    {name:"Case",label:"Cases",icon:"📂"}

];

const grid = document.getElementById("grid");

objects.forEach(o=>{

    grid.innerHTML += `

    <div class="card"
         onclick="openObject('${o.name}')">

        <div class="icon">

            ${o.icon}

        </div>

        <div>

            ${o.label}

        </div>

    </div>

    `;

});

function openObject(objectName){

    location.href =
        `records.html?object=${objectName}`;

}
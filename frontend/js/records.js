const params = new URLSearchParams(location.search);

const objectName = params.get("object");

document.getElementById("title").innerText = objectName;

let allRecords = [];

async function loadRecords() {

    try {

        const response = await fetch(`${CONFIG.API_URL}/records/${objectName}`);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load records");
        }

        allRecords = data.records || [];

        render(allRecords);

    } catch (err) {

        console.error(err);

        document.getElementById("records").innerHTML = `
            <div class="record">
                <h3>Error Loading Records</h3>
                <div class="subtitle">${err.message}</div>
            </div>
        `;
    }

}

function render(records) {

    const list = document.getElementById("records");

    list.innerHTML = "";

    records.forEach(r => {

        // ---------- Title ----------
        let title = "";

        if (r.Name) {

            title = r.Name;

        } else if (r.FirstName || r.LastName) {

            title = `${r.FirstName ?? ""} ${r.LastName ?? ""}`.trim();

        } else if (r.Company) {

            title = r.Company;

        } else {

            title = r.Id;

        }

        // ---------- Subtitle ----------
        let subtitle =
            r.Type ||
            r.Status ||
            r.StageName ||
            r.Company ||
            r.Phone ||
            r.Email ||
            "";

        list.innerHTML += `

            <div class="record"
                 onclick="openRecord('${r.Id}')">

                <h3>${title}</h3>

                <div class="subtitle">
                    ${subtitle}
                </div>

            </div>

        `;

    });

}

function openRecord(id) {

    location.href = `record.html?object=${objectName}&id=${id}`;

}
function createRecord(){

    location.href =
`create.html?object=${objectName}`;

}
document.getElementById("search").addEventListener("input", e => {

    const text = e.target.value.toLowerCase();

    render(

        allRecords.filter(r => {

            const title =
                r.Name ||
                `${r.FirstName ?? ""} ${r.LastName ?? ""}`.trim() ||
                r.Company ||
                "";

            return title.toLowerCase().includes(text);

        })

    );

});

loadRecords();
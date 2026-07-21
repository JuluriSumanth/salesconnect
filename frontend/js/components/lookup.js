window.SalesConnect = window.SalesConnect || {};

SalesConnect.Lookup = class {

    constructor(field){

        this.field = field;

    }

    render(){

        return `

        <div class="lookup">

            <input

                class="input lookup-input"

                id="${this.field.name}_display"

                placeholder="Search ${this.field.label}"

                autocomplete="off"

                onkeyup="lookupSearch('${this.field.name}')">

            <input

                type="hidden"

                id="${this.field.name}">

            <div

                id="${this.field.name}_results"

                class="lookup-results">

            </div>

        </div>

        `;

    }

};
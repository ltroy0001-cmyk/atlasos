let properties = [];
let businesses = [];
let investors = [];

function showSection(id){

    document.querySelectorAll('.section')
    .forEach(section => {
        section.classList.add('hidden');
    });

    document.getElementById(id)
    .classList.remove('hidden');
}

function addProperty(){

    const value =
    document.getElementById('propertyName').value;

    if(!value) return;

    properties.push(value);

    render();
}

function addBusiness(){

    const value =
    document.getElementById('businessName').value;

    if(!value) return;

    businesses.push(value);

    render();
}

function addInvestor(){

    const value =
    document.getElementById('investorName').value;

    if(!value) return;

    investors.push(value);

    render();
}

function render(){

    document.getElementById('propertyCount')
    .innerText = properties.length;

    document.getElementById('businessCount')
    .innerText = businesses.length;

    document.getElementById('investorCount')
    .innerText = investors.length;

    document.getElementById('propertyList')
    .innerHTML = properties.map(p =>
    `<li>${p}</li>`).join('');

    document.getElementById('businessList')
    .innerHTML = businesses.map(p =>
    `<li>${p}</li>`).join('');

    document.getElementById('investorList')
    .innerHTML = investors.map(p =>
    `<li>${p}</li>`).join('');
}

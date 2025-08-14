console.log("Website is up and running")

var listItem = document.querySelector('#list-item');
var saveItem = document.querySelector('#save');


saveItem.addEventListener('click', () => {
    const value = listItem.value;
    localStorage.setItem('myData', value)
    console.log(value)
    var p = document.createElement('p')
    p.innerText = value;

    document.body.append(p);

p.addEventListener('click', () => { 
 p.innerHTML = `<s>${value}</s>`;
});

});


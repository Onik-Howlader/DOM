// const { createElement } = require("react");

console.log('Hello js')

//hold single element with getElementById
const title = document.getElementById('title');
console.log(title)
title.innerText = 'Hello DOM';
title.style.color='red'
title.style.backgroundColor='black'

//hold single element by qurayselector

const title2 = document.querySelector('#title-2')
title2.style.color='red';
const list = document.querySelector('.li-itmes')
list.style.color='green'

//hold many items
const items = document.getElementsByClassName('li-itmes')
console.log(items)
for (let index = 0; index < items.length; index++) {
    const element = items[index];
    element.style.color='green';
    
}

const element = document.getElementsByTagName('p');
    console.log(element)
    for (const elements of element) {
        console.log(elements)
        elements.style.color='green'
    }

const bodyEle = document.querySelector('body')
console.log(bodyEle.childNodes)

const ul = document.getElementById('li-container')
console.log(ul.previousSibling)
console.log(ul.previousElementSibling)

// add new class or id name
document.querySelector('h2').setAttribute("class", "ti");

// remove any class or id
document.querySelector('h2').removeAttribute('class')

// show class name or id
const show = document.querySelector('h2').getAttribute("class")
console.log('the element is',show)

//add element
const li = document.createElement("li");
li.innerText = 'name';
console.log(li)
ul.append(li)

//add className
const p = document.querySelector('p');
p.classList.add('text', 'manyText')
console.log(p)
p.classList.remove('manyText')

//before innettext
// const ul = document.querySelector('ul');
// const ilists = document.getElementById('ilists');

// const li = document.createElement('li');
// li.innerText = 'insert Before';
// ul.insertBefore(li, ilists)
// Callback 
// Callback (колбэк) — это функция, которую передают в другую функцию как аргумент, чтобы она выполнилась позже, после завершения какой-то операции.

// То есть одна функция вызывает другую — не сразу, а в нужный момент.


function hello(name) {
    console.log("Привет," + name)
}

function dastan(callbak) {
    callbak("Иман ")
    callbak("Айпери ")
    callbak("Марал")
}
dastan(hello)

function akylai() {
    console.log("Акылай")
}
setTimeout(akylai,2000)


let numbers = [1, 2, 3, 4, 5]
numbers.forEach((beka) => {
    console.log(beka * 2)
})

// Фукнция (beka) => {
// console.log(beka * 2)} - колбэк, который вызывается для каждого элемента массива

let resalt = document.querySelector('.result')
let product =[
    {
        image: "https://img.freepik.com/premium-photo/white-orchid-pot-pink-space_190302-157.jpg?w=2000",
        id:1,
        title: "Архидея",
        price: 6500,
        category: ""
        

    },
    {
        image:"https://kartinki.pics/pics/uploads/posts/2022-09/1663033387_24-kartinkin-net-p-gollandskie-rozi-krasivo-24.jpg",
        id: 2,
        title: "Роза",
        price: 5000
        

    },
    {
        image:"https://decorize.com.ua/image/catalog/2022/12.(3).2022/_DSC6034.JPG",
        id: 3,
        title: "Тюльпан",
        price: 8000

    },
    {
        image:"https://fb.ru/misc/i/gallery/18979/3822996.jpg",
        id:4,
        title: "Фиалка",
        price: 6500

    },
    {
        image:"https://tse2.mm.bing.net/th/id/OIP.EHUtMJMoBCKZlYJq7PXxEAHaG9?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
        id: 5,
        title: "Калла",
        price: 1150

    },
    {
        image:"https://th.bing.com/th/id/R.76f5d4f488e077b8617db09b14d785ca?rik=uBFfjcxf49azRA&pid=ImgRaw&r=0",
        id: 6,
        title: "Пион",
        price: 8000
        

    }
]
function showProduct() {
    resalt.innerHTML = product.map((n) => {
        return`
        <div class="card">
        <img src=${n.image}>
        <h1>${n.title}</h1>
        <p>${n.price}</p>
        <p>${n.category}</p>
        <button onclick="deleteProduct(${n.id})"
        >Удалить</button>
        <button>Редактировать</button>
        </div>`
    }).join("")
}
showProduct()

function deleteProduct(id) {
    product = product.filter(item => item.id !== id)
    showProduct()  
}
// item - это каждый объект из массива product
// item.id !== id - проверка: id текущего объекта не равен id, который мы хотим удалить

let name = document.getElementById('newProduct')
let addBtn = document.getElementById('addBtn')
let namee = document.getElementById('newPrice')
let nam = document.getElementById('catigory')
let newPhoto = document.getElementById('newPhoto')


addBtn.onclick = function() {
    let newProduct = {
        id: Date.now(),
        title: name.value,
        price: namee.value,
        category:nam.value,
        image:newPhoto.value
    }
    product.push(newProduct)
    name.value = ""
    namee.value = ""
    nam.value = ""
    newPhoto = ""
    showProduct()
}

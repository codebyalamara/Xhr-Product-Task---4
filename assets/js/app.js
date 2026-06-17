const cl = console.log

const spinner = document.getElementById('spinner')

const BASE_URL = `https://fakestoreapi.com`
const PRODUCT_URL = `${BASE_URL}/products`

const productForm = document.getElementById('productForm')
const titleControl = document.getElementById('title')
const priceControl = document.getElementById('price')
const categoryControl = document.getElementById('category')
const descriptionControl = document.getElementById('description')
const addProductBtn = document.getElementById('addProductBtn')
const updateProductBtn = document.getElementById('updateProductBtn')

let productsArr = []
let updateId = null

function snackbar(msg, icon){
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}

fetchProducts()

function createProductCards(arr){
    const productContainer = document.getElementById('productContainer')

    let result = ''

    arr.forEach(product => {
        result += `
            <div class="col-md-3 mb-3" id="${product.id}">
                <div class="card product-card h-100">

                    <div class="card-header">
                        <h3>${product.title}</h3>
                    </div>

                    <div class="card-body">
                        <p class="product-price">Price : $${product.price}</p>
                        <p class="product-category">Category : ${product.category}</p>
                        <p>${product.description}</p>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-sm btn-outline-info">
                            Edit
                        </button>

                        <button onclick="onRemove(this)" class="btn btn-sm btn-outline-danger">
                            Remove
                        </button>
                    </div>

                </div>
            </div>
        `
    })

    productContainer.innerHTML = result
}

function fetchProducts(){
    spinner.classList.remove('d-none')

    let xhr = new XMLHttpRequest()

    xhr.open('GET', PRODUCT_URL)
    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let data = JSON.parse(xhr.response)

            productsArr = [...data]

            createProductCards(data.reverse())

            spinner.classList.add('d-none')
        }else{
            spinner.classList.add('d-none')
            snackbar('Something went wrong', 'error')
        }
    }

    xhr.onerror = function(){
        spinner.classList.add('d-none')
        snackbar('Something went wrong', 'error')
    }
}

function onProductSubmit(eve){
    eve.preventDefault()

    if(
        !titleControl.value.trim() ||
        !priceControl.value.trim() ||
        !categoryControl.value.trim() ||
        !descriptionControl.value.trim()
    ){
        Swal.fire({
            title: 'All Fields Are Required',
            text: 'Please fill all the fields before submitting.',
            icon: 'warning',
            confirmButtonText: 'OK'
        })
        return
    }

    let PRODUCT_OBJ = {
        title: titleControl.value,
        price: priceControl.value,
        category: categoryControl.value,
        description: descriptionControl.value
    }

    spinner.classList.remove('d-none')

    let xhr = new XMLHttpRequest()

    xhr.open('POST', PRODUCT_URL)
    xhr.setRequestHeader('Content-Type', 'application/json; charset=UTF-8')
    xhr.send(JSON.stringify(PRODUCT_OBJ))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            res.title = PRODUCT_OBJ.title
            res.price = PRODUCT_OBJ.price
            res.category = PRODUCT_OBJ.category
            res.description = PRODUCT_OBJ.description

            productForm.reset()

            let col = document.createElement('div')
            col.className = 'col-md-3 mb-3'
            col.id = res.id

            col.innerHTML = `
                <div class="card product-card h-100">

                    <div class="card-header">
                        <h3>${res.title}</h3>
                    </div>

                    <div class="card-body">
                        <p class="product-price">Price : $${res.price}</p>
                        <p class="product-category">Category : ${res.category}</p>
                        <p>${res.description}</p>
                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-sm btn-outline-info">
                            Edit
                        </button>

                        <button onclick="onRemove(this)" class="btn btn-sm btn-outline-danger">
                            Remove
                        </button>
                    </div>

                </div>
            `

            productContainer.prepend(col)

            spinner.classList.add('d-none')
            snackbar(`New comment with id ${res.id} created successfully !!!`, 'success')
        }else{
            spinner.classList.add('d-none')
            snackbar('Something went wrong', 'error')
        }
    }

    xhr.onerror = function(){
        spinner.classList.add('d-none')
        snackbar('Something went wrong', 'error')
    }
}

function onEdit(ele){
    updateId = ele.closest('.col-md-3').id

    let EDIT_URL = `${BASE_URL}/products/${updateId}`

    spinner.classList.remove('d-none')

    let xhr = new XMLHttpRequest()

    xhr.open('GET', EDIT_URL)
    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            titleControl.value = res.title
            priceControl.value = res.price
            categoryControl.value = res.category
            descriptionControl.value = res.description

            addProductBtn.classList.add('d-none')
            updateProductBtn.classList.remove('d-none')

            spinner.classList.add('d-none')
        }else{
            spinner.classList.add('d-none')
            snackbar('Something went wrong', 'error')
        }
    }
}

function onUpdateProduct(){
    if(
        !titleControl.value.trim() ||
        !priceControl.value.trim() ||
        !categoryControl.value.trim() ||
        !descriptionControl.value.trim()
    ){
        Swal.fire({
            title: 'All Fields Are Required',
            text: 'Please fill all the fields before updating.',
            icon: 'warning',
            confirmButtonText: 'OK'
        })
        return
    }

    let UPDATE_OBJ = {
        title: titleControl.value,
        price: priceControl.value,
        category: categoryControl.value,
        description: descriptionControl.value
    }

    spinner.classList.remove('d-none')

    let UPDATE_URL = `${BASE_URL}/products/${updateId}`

    let xhr = new XMLHttpRequest()

    xhr.open('PATCH', UPDATE_URL)
    xhr.setRequestHeader('Content-Type', 'application/json; charset=UTF-8')
    xhr.send(JSON.stringify(UPDATE_OBJ))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let card = document.getElementById(updateId)

            card.querySelector('h3').innerHTML = UPDATE_OBJ.title
            card.querySelector('.product-price').innerHTML = `Price : $${UPDATE_OBJ.price}`
            card.querySelector('.product-category').innerHTML = `Category : ${UPDATE_OBJ.category}`
            card.querySelector('.card-body p:last-child').innerHTML = UPDATE_OBJ.description
            productForm.reset()

            addProductBtn.classList.remove('d-none')
            updateProductBtn.classList.add('d-none')

            spinner.classList.add('d-none')
           snackbar(`Comment with id ${updateId} updated successfully !!!`, 'success')
           updateId = null
        }else{
            spinner.classList.add('d-none')
            snackbar('Something went wrong', 'error')
        }
    }

    xhr.onerror = function(){
        spinner.classList.add('d-none')
        snackbar('Something went wrong', 'error')
    }
}

function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-3').id

    Swal.fire({
        title: 'Are you sure?',
        text: 'Do you want to remove this product?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, Remove',
        cancelButtonText: 'Cancel'
    }).then(result => {
        if(result.isConfirmed){
            spinner.classList.remove('d-none')

            let REMOVE_URL = `${BASE_URL}/products/${REMOVE_ID}`

            let xhr = new XMLHttpRequest()

            xhr.open('DELETE', REMOVE_URL)
            xhr.send(null)

            xhr.onload = function(){
                if(xhr.status >= 200 && xhr.status <= 299){
                    document.getElementById(REMOVE_ID).remove()

                    spinner.classList.add('d-none')
                    snackbar(`Comment with id ${REMOVE_ID} removed successfully !!!`, 'success')
                }else{
                    spinner.classList.add('d-none')
                    snackbar('Something went wrong', 'error')
                }
            }

            xhr.onerror = function(){
                spinner.classList.add('d-none')
                snackbar('Something went wrong', 'error')
            }
        }
    })
}

productForm.addEventListener('submit', onProductSubmit)
updateProductBtn.addEventListener('click', onUpdateProduct)
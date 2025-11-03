function save(){
let productName = document.querySelector("#productName").value
let productDesp = document.querySelector("#productDescription").value
let productCategory = document.querySelector("#productCategory").value
let productPrice = document.querySelector("#productPrice").value
let img = document.querySelector("#productImage")
let mImg = img.files[0]
var link = URL.createObjectURL(mImg)
// console.log(mImg)

// special addition start 

let main =document.getElementById("main")

// special addition end
if(productName.trim()=="" || productDesp.trim()=="" || productCategory.trim()=="" || productPrice.trim()=="" || img.value==""){
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Pls Fill All Fields!",
//   footer: '<a href="#">Yo </a>'
});

    return
}else{
    Swal.fire({
  title: "Good job!",
  text: "You added a product!",
  icon: "success"
});
main.innerHTML+=`
        <div class="card">
            <img src="${link}" alt="" class="cardImg">
            <h1 class="ms-2 mt-4">${productName}</h1>
            <h5 class="ms-2 cate">Category: ${productCategory}</h5>
            <span class="ms-2 fs-2 star">★ ★ ★ ★ ★</span>
            <p class="ms-2">${productDesp}</p>
            <h1 class="ms-2">${productPrice}</h1>
            <button class="btn btn-primary">Add to Cart</button>
            <button class="btn btn-secondary mt-2">Buy Now</button>
        </div>
`
}
document.querySelector("#productName").value = "";
document.querySelector("#productDescription").value = "";
document.querySelector("#productCategory").value = "";
document.querySelector("#productPrice").value = "";
document.querySelector("#productImage").value = "";


}
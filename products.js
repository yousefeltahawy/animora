import { createClient }
from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
"https://mpsltocppjctgnwfwgwh.supabase.co",

"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wc2x0b2NwcGpjdGdud2Z3Z3doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1NDc1NTMsImV4cCI6MjA5NzEyMzU1M30.RzQUfV3KuhfPXa4NvB5jpVOmbBc6fbwbIzSlhvERhcc"
);

async function loadProducts(){

const { data, error } =
await supabase
.from("products")
.select("*");

if(error){
console.log(error);
return;
}

const container =
document.getElementById(
"products-container"
);

container.innerHTML = "";

data.forEach(product=>{

container.innerHTML += `

<div class="product-card">

<div class="product-image">
<img
src="${
product.image ||
'https://placehold.co/400x300/111/8b5cf6?text=Animora'
}"
style="
width:100%;
height:220px;
object-fit:cover;
border-radius:20px;
">
</div>

<h3>
${product.name}
</h3>

<p>
${product.category || ""}
</p>

<div class="price">
${product.price} EGP
</div>

<button class="btn">
Add To Cart
</button>

</div>

`;

});

}

loadProducts();
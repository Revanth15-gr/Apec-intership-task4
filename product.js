const products = [
    {name:"Laptop", category:"electronics", price:50000, rating:4.5},
    {name:"Smartphone", category:"electronics", price:20000, rating:4.2},
    {name:"Shoes", category:"fashion", price:3000, rating:4.8},
    {name:"T-Shirt", category:"fashion", price:800, rating:4.0},
];

const productList = document.getElementById('product-list');
const filterCategory = document.getElementById('filter-category');
const sortBy = document.getElementById('sort-by');

function renderProducts(items){
    productList.innerHTML = '';
    items.forEach(p => {
        const div = document.createElement('div');
        div.className = 'product-item';
        div.innerHTML = `<h3>${p.name}</h3><p>Category: ${p.category}</p><p>Price: ₹${p.price}</p><p>Rating: ${p.rating}</p>`;
        productList.appendChild(div);
    });
}

function filterAndSort(){
    let filtered = products;
    if(filterCategory.value !== 'all'){
        filtered = filtered.filter(p => p.category === filterCategory.value);
    }
    if(sortBy.value === 'rating'){
        filtered.sort((a,b) => b.rating - a.rating);
    } else if(sortBy.value === 'price-low'){
        filtered.sort((a,b) => a.price - b.price);
    } else if(sortBy.value === 'price-high'){
        filtered.sort((a,b) => b.price - a.price);
    }
    renderProducts(filtered);
}

filterCategory.addEventListener('change', filterAndSort);
sortBy.addEventListener('change', filterAndSort);

renderProducts(products);

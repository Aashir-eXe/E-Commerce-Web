 const password = "12345"; 
  const user = prompt("Enter Password Here :");

  if (user !== password) {
    alert("Ghalat password. Aap ko login nahi karne diya jayega.");
    window.location.href = "index.html";
  } else {
    // document.write("<h1>Admin! Area</h1><p></p>");

  }




let products = JSON.parse(localStorage.getItem('products')) || [
  {name: 'Shoes', img: 'https://via.placeholder.com/300', price: 2000},
  {name: 'Watch', img: 'https://via.placeholder.com/300', price: 1500},
  {name: 'Bag', img: 'https://via.placeholder.com/300', price: 1200}
];


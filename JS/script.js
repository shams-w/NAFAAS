    let total = 0;
    function addToTotal(price) {
        total += price;
        document.getElementById("total").innerText = "Total Price: $" + total;
    }
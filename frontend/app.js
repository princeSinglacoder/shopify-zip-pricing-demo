const API_URL = "https://shopify-zip-pricing-demo-afxu.onrender.com/api/get-price";


async function checkPrice() {
    const zipInput = document.getElementById("zip-input");
    const zip = zipInput.value.trim();
    const btn = document.getElementById("btn-check");
    const resultBox = document.getElementById("result-box");
    
    if (!zip) {
        alert("Please enter a ZIP Code");
        return;
    }

    btn.textContent = "Checking...";
    btn.disabled = true;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                product_id: "1",
                zip_code: zip
            })
        });

        if (!response.ok) {
            throw new Error("HTTP Status " + response.status);
        }

        const data = await response.json();
        
        document.getElementById("result-zip").textContent = zip;
        
        const origPriceEl = document.getElementById("price-original");
        const currPriceEl = document.getElementById("price-current");

        if (data.price) {
            document.getElementById("result-price").textContent = data.price;
            
            // Show original cross-out price and update current price
            origPriceEl.classList.remove("hidden");
            currPriceEl.textContent = data.price;
            currPriceEl.classList.add("special");
        } else {
            document.getElementById("result-price").textContent = "Standard Rate Apply";
            
            // Reset to standard price
            origPriceEl.classList.add("hidden");
            currPriceEl.textContent = "$1000";
            currPriceEl.classList.remove("special");
        }
        
        resultBox.style.display = "block";
    } catch (err) {
        console.error(err);
        alert("Error connecting to backend API. Please make sure the FastAPI server is running on port 8000.");
    } finally {
        btn.textContent = "Check Price";
        btn.disabled = false;
    }
}

// Attach event listener to check button
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn-check");
    if (btn) {
        btn.addEventListener("click", checkPrice);
    }
});

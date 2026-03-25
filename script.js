let selectedProduct = null;
let productPrice = 0;
let points = 0;
let remainingMoney = 0; 
let machineStatus = 'ready'; 
let firstMoneyInput = false; 


const productStock = {
    1: { name: "PAO", price: 215.00, stock: 5 },
    2: { name: "PAO M WASH", price: 250.00, stock: 0 },
    3: { name: "OMO", price: 159.00, stock: 5 },
    4: { name: "ESSENCE SUPER PLUS", price: 189.00, stock: 5 },
    5: { name: "DOWNY COMCENTRATED", price: 189.00, stock: 5 },
    6: { name: "DOWNY", price: 169.00, stock: 5 },
    7: { name: "BREEZE CAPSULE ", price: 149.00, stock: 5 },
    8: { name: "BREEZE", price: 169.00, stock: 5 },
    9: { name: "BREEZE EXCEL GOLD", price: 239.00, stock: 5 },
    10: { name: "ATTACK EASY POWDER", price: 139.00, stock: 5 }
};


function selectProduct(productId) {
    if (machineStatus !== 'ready') {
        alert("เครื่องอยู่ในสถานะเครื่องเสีย ไม่สามารถเลือกสินค้าได้.");
        return; 
    }

    
    if (productStock[productId].stock <= 0) {
        alert(`${productStock[productId].name} - ของหมด`);
        return; 
    }

   
    if (remainingMoney < productStock[productId].price) {
        alert(`คุณมีเงินคงเหลือ ฿${remainingMoney.toFixed(2)} ไม่เพียงพอสำหรับ ${productStock[productId].name}.`);
        return; 
    }

    productPrice = productStock[productId].price; 
    selectedProduct = productStock[productId].name; 

   
    document.getElementById('selectedProduct').innerText = `Selected Product: ${selectedProduct}`;
    document.getElementById('price').innerText = `Price: ฿${productPrice.toFixed(2)}`;
}


function buyProduct() {
    if (machineStatus !== 'ready') {
        document.getElementById('resultMessage').innerText = "เครื่องอยู่ในสถานะเครื่องเสีย ไม่สามารถทำรายการได้.";
        return; 
    }
    const moneyInput = document.getElementById('money').value;
    const money = parseFloat(moneyInput);
    const resultMessage = document.getElementById('resultMessage');


  
    if (!firstMoneyInput) {
        
        if (isNaN(money) || money <= 0) {
            resultMessage.innerText = "กรุณาใส่เงิน";
            return;
        }
        remainingMoney += money; 
        firstMoneyInput = true; 
    }

    
    if (!selectedProduct) {
        resultMessage.innerText = "กรุณาเลือกสินค้าก่อน.";
        return;
    }

    
    if (remainingMoney < productPrice) {
        resultMessage.innerText = "จำนวนเงินไม่เพียงพอ.";
        return;
    }

   
    const change = remainingMoney - productPrice;
    points += Math.floor(productPrice / 10); 
    resultMessage.innerText = `ขอบคุณสำหรับการซื้อ ${selectedProduct}!`;
    document.getElementById('pointsDisplay').innerText = `Points: ${points}`;

    
    alert(`ทอนเงิน: ฿${change.toFixed(2)}\nเงินคงเหลือ: ฿${change.toFixed(2)}`);
    remainingMoney = change;

   
    const productId = Object.keys(productStock).find(id => productStock[id].name === selectedProduct);
    productStock[productId].stock -= 1; 

    
    selectedProduct = null;
    productPrice = 0; 
    document.getElementById('selectedProduct').innerText = `Selected Product: None`;
    document.getElementById('price').innerText = `Price: ฿0.00`;

    
    if (remainingMoney > 0) {
        document.getElementById('resultMessage').innerText += `\nคุณมีเงินคงเหลือ ฿${remainingMoney.toFixed(2)}.\nคุณสามารถเลือกซื้อสินค้าอื่นได้.`;
    }
}


function cancelTransaction() {
    if (remainingMoney > 0) {
        alert(`การทำรายการถูกยกเลิก.\nทอนเงิน: ฿${remainingMoney.toFixed(2)}`);
        remainingMoney = 0; 
        firstMoneyInput = false; 
    }
    

    selectedProduct = null;
    productPrice = 0; 
    document.getElementById('selectedProduct').innerText = `Selected Product: None`;
    document.getElementById('price').innerText = `Price: ฿0.00`;
    document.getElementById('resultMessage').innerText = "การทำรายการถูกยกเลิก.";
}


function toggleMachineStatus() {
    if (machineStatus === 'ready') {
        machineStatus = 'outOfOrder'; 
        alert("เครื่องอยู่ในสถานะเครื่องเสีย.");
    } else {
        machineStatus = 'ready'; 
        alert("เครื่องมีสถานะพร้อมทำงาน.");
    }
}
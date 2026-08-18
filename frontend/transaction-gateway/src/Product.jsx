import React from 'react'
import blueShirt from "./assets/blue-tshirt.avif"

const Product = () => {

    const amount = 500;
    const currency = "INR";
    const receiptId="receipt#1";

    const paymentHandler = async() =>{
        const response = await fetch("http://localhost:5000/orders", {
            method:"POST",
            body: JSON.stringify({
                amount,
                currency,
                receipt:receiptId,
            }),
            headers:{
                "Content-Type":"application/json",
            }
        });

        const order = await response.json();
        console.log("Order:", order);
        
const options = {
    key: "rzp_test_TDOEQBc0hBPjcN",
    amount: order.amount,
    currency: order.currency,
    name: "Transaction Gateway",
    description: "Tshirt Purchase",
    order_id: order.id,

    handler: async function (response) {
         await fetch("http://localhost:5000/verify", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(response)
    });
    },

    theme: {
        color: "#3399cc",
    },
};

const razorpay = new window.Razorpay(options);
razorpay.open();
    }
  return (
    <div><h2>Tshirt</h2>
          <p>Solid blue cotton tshirt</p>
          <img src={blueShirt} style={{height:"300px"}}></img>
          <br>
          </br>
          <br></br>
          <button onClick={paymentHandler}>pay</button></div>
  )
}

export default Product



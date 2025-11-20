// Hotel Billing System - JavaScript

function generateBill() {
    let name = document.getElementById("guestName").value;
    let room = document.getElementById("roomNo").value;
    let days = Number(document.getElementById("daysStayed").value);
    let charge = Number(document.getElementById("roomCharge").value);
    let food = Number(document.getElementById("foodCharges").value);

    if (!name || !room || !days || !charge) {
        alert("⚠ Please fill all required fields!");
        return;
    }

    let roomTotal = days * charge;
    let total = roomTotal + food;
    let gst = total * 0.12;
    let grandTotal = total + gst;

    document.getElementById("billOutput").innerHTML = `
        <h3>Final Bill</h3>
        <p><strong>Guest:</strong> ${name}</p>
        <p><strong>Room No:</strong> ${room}</p>
        <p><strong>Days Stayed:</strong> ${days}</p>
        <hr>
        <p>Room Charges: ₹${roomTotal}</p>
        <p>Food/Service: ₹${food}</p>
        <p>GST (12%): ₹${gst.toFixed(2)}</p>
        <hr>
        <h3>Total Amount: ₹${grandTotal.toFixed(2)}</h3>
    `;
}

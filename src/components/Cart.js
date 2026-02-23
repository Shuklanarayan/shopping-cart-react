function Cart() {
  return (
    <div style={{ padding: "20px", borderTop: "1px solid #ccc" }}>
      <h2>Cart Page</h2>

      <form style={{ maxWidth: "320px" }}>
        <input
          type="text"
          placeholder="Full Name"
          style={{ width: "100%", marginBottom: "8px" }}
        />
        <input
          type="text"
          placeholder="Address"
          style={{ width: "100%", marginBottom: "8px" }}
        />
        <input
          type="text"
          placeholder="City"
          style={{ width: "100%", marginBottom: "8px" }}
        />
        <input
          type="text"
          placeholder="Pincode"
          style={{ width: "100%", marginBottom: "8px" }}
        />
        <input
          type="text"
          placeholder="Mobile Number"
          style={{ width: "100%", marginBottom: "8px" }}
        />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Cart;
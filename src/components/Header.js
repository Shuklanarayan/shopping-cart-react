function Header() {
  return (
    <div style={{ padding: "10px", background: "#222", color: "white" }}>
      <h2>🛒 MyShop</h2>
      <input
        type="text"
        placeholder="Search product..."
        style={{ padding: "5px", width: "200px" }}
      />
    </div>
  );
}

export default Header;
function AccountSettings() {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div
      style={{
        padding: "40px",
        color: "inherit",
      }}
    >
      <h1>⚙️ Account Settings</h1>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #333",
          borderRadius: "10px",
        }}
      >
        <h3>User Information</h3>

        <p>
          <strong>Name:</strong>{" "}
          {user.name || "Not Available"}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {user.email || "Not Available"}
        </p>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #333",
          borderRadius: "10px",
        }}
      >
        <h3>Application Settings</h3>

        <p>
          Theme preference is saved in
          LocalStorage.
        </p>

        <p>
          You can switch Dark / Light Mode
          from Settings menu.
        </p>
      </div>
    </div>
  );
}

export default AccountSettings;
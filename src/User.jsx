export default function User({ user }) {
  const userStyle = {
    border: "2px solid blue",
    margin: "20px",
    padding: "20px",
    borderRadius: "20px",
  };
  return (
    <div style={userStyle}>
      {user.email} <br />
      {user.address.street}
    </div>
  );
}

export default function UserList({ users }) {
  return (
    <div>
      {users.map(u => (
        <div key={u.id} style={cardStyle}>
          <strong>{u.name}</strong>
          <div>{u.role}</div>
          <div>{u.email}</div>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  background: "#a0a0a4ff",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "8px"
};
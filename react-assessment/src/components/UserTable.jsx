export default function UserTable({ users, showActions = false, onDelete }) {
  return (
    <div>
      <div className="table-label">Table 1</div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Last Name</th>
            <th>Position</th>
            {showActions && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={showActions ? 4 : 3}>
                {showActions ? "No users yet. Add one above." : "No users found."}
              </td>
            </tr>
          ) : (
            users.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.lastname || user.lastName}</td>
                <td>{user.position}</td>
                {showActions && (
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => onDelete(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

import { useEffect, useState } from 'react';
import axios from 'axios';

function UserList() {
  // Three required state variables
  const [listOfUsers, setListOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // State for name search and expanded user card
  const [search, setSearch] = useState('');
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        setLoading(true);
        setError('');
        const response = await axios.get(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controller.signal }
        );
        setListOfUsers(response.data);
      } catch (err) {
        // Ignore the cancellation when the component unmounts.
        if (err.code !== 'ERR_CANCELED') {
          setError('Could not load users. Check your internet and try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  const filteredUsers = listOfUsers.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="notice">Loading users...</p>;
  if (error) return <p className="notice error" role="alert">{error}</p>;

  return (
    <section>
      <div className="toolbar">
        <label htmlFor="search">Search users by name</label>
        <input
          id="search"
          type="search"
          placeholder="Type a name..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <span className="count">{filteredUsers.length} user(s) found</span>
      </div>

      <div className="user-grid">
        {filteredUsers.map((user) => {
          const isOpen = selectedUserId === user.id;

          return (
            <article key={user.id} className="user-card">
              <button
                type="button"
                className="card-button"
                aria-expanded={isOpen}
                onClick={() => setSelectedUserId(isOpen ? null : user.id)}
              >
                <div className="avatar">{user.name.charAt(0)}</div>
                <div className="main-info">
                  <h2>{user.name}</h2>
                  <p>{user.email}</p>
                  <p className="company">{user.company.name}</p>
                </div>
                <span className="detail-label">{isOpen ? 'Hide details −' : 'View details +'}</span>
              </button>

              {isOpen && (
                <div className="details">
                  <p><strong>Phone:</strong> {user.phone}</p>
                  <p><strong>Website:</strong> {user.website}</p>
                  <p>
                    <strong>Address:</strong> {user.address.street}, {user.address.suite},
                    {' '}{user.address.city}, {user.address.zipcode}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filteredUsers.length === 0 && (
        <p className="notice">No users match your search.</p>
      )}
    </section>
  );
}

export default UserList;

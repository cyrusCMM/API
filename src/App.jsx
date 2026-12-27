import UserList from './UserList.jsx';

function App() {
  return (
    <main className="container">
      <header className="page-header">
        <span className="eyebrow">GOMYCODE REACT CHECKPOINT</span>
        <h1>User Directory</h1>
        <p>Explore users, search by name, and click a card for more details.</p>
      </header>
      <UserList />
    </main>
  );
}

export default App;

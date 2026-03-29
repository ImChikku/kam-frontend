import { useState } from "react";
import axios from "axios";

function App() {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({
    companyName: "",
    industry: "",
    email: "",
    phone: ""
  });

  const fetchAccounts = async () => {
    const res = await axios.get("http://localhost:8080/api/accounts");
    setAccounts(res.data);
  };

  const createAccount = async () => {
    await axios.post("http://localhost:8080/api/accounts", form);
    fetchAccounts();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>KAM System (Vite)</h1>

      <h2>Create Account</h2>
      <input placeholder="Company" onChange={e => setForm({...form, companyName: e.target.value})} /><br/>
      <input placeholder="Industry" onChange={e => setForm({...form, industry: e.target.value})} /><br/>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} /><br/>
      <input placeholder="Phone" onChange={e => setForm({...form, phone: e.target.value})} /><br/>
      <button onClick={createAccount}>Create</button>

      <h2>Accounts</h2>
      <button onClick={fetchAccounts}>Load Accounts</button>

      <ul>
        {accounts.map(acc => (
          <li key={acc.id}>
            {acc.companyName} - {acc.industry}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
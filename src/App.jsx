import { useState } from 'react'
function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [hobbies, setHobbies] = useState([]);
  const [country, setCountry] = useState('');
  const [message, setMessage] = useState('');
  const [msg, setMsg] = useState('');

  const handleHobbies =(e)=>{
    const {value,checked} =e.target
    if(checked){
      setHobbies([...hobbies,value])
    }else{
      hobbies.filter((h)=> h!=value);
    }
  }

  const Validation = () => {
    if (name && email && password && gender && hobbies.length > 0 && country && message) {
      if (!email.includes('@')) {
        setMsg('Enter correct email');
      } else if (password.length < 6) {
        setMsg('Password must be at least 6 characters');
      } else {
        setMsg('Form submitted successfully!');
      }
    } else {
      alert('Enter all fields');
    }
  };

  return (
    <>
      <div className="App">
        <h2>Form Validation Example</h2>

        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /><br/>

        <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /><br/>

        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} /><br/>

        <label>Gender:</label><br/>
        <input type="radio"  value="Male" onChange={(e) => setGender(e.target.value)} /> Male
        <input type="radio"  value="Female" onChange={(e) => setGender(e.target.value)} /> Female
        <br/>

        <label>Hobbies:</label><br/>
        <input type="checkbox" value="Reading" onChange={handleHobbies} /> Reading
        <input type="checkbox" value="Music" onChange={handleHobbies} /> Music
        <input type="checkbox" value="Traveling" onChange={handleHobbies} /> Traveling
        <br/>

        <label>Country:</label><br/>
        <select value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="">Select Country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
        </select>
        <br/>

        <label>Message:</label><br/>
        <textarea placeholder="Enter your message" value={message} onChange={(e) => setMessage(e.target.value)} />
        <br/>

        <button onClick={Validation}>Submit</button>

        {msg && (
          <div>
            <p>Status: {msg}</p>
          </div>
        )}
      </div>
    </>
  )
}

export default App

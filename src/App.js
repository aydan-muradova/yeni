import { useState } from "react";
function App() {
const [data, setData] = useState("")
const [error, setError] = useState("")

  const takeData = (e) =>{
   
    const value = e.target.value;
    const regex = /^[A-Za-z0-9]*$/;
    if (regex.test(value)){
      setData(value);

    }
  }
 
    

  const formData = (e) =>{
    e.preventDefault()
 
    if (data.length < 10){

    
    setError("Ancaq hərf və rəqəmlərdən ibarət minimum 10 simvol olmalıdır");
    return
  }
setError("");
  console.log(data);
  setData("")}

  
  return (
    <div>
<form onSubmit={formData}>
  <input type="text" placeholder="email" />
  <br/>
        <input value={data} onChange={takeData} type="text" placeholder="password" />

        {error && <p style={{ color: "red" }}>{error}</p>}
   
      <br/>
      <button>Show</button>
</form>
   </div>
  )
}

export default App





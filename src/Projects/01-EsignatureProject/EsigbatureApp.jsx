import React from 'react'
import Title from '../Component/Title'
import { useState} from 'react'
export default function EsigbatureApp() {

const [name, setname] = useState("Your signature");
const [date, setdate] = useState("");

const handleDateChange = (e) => {
  setdate(e.target.value);
}

const handleNameChange = (e) => {
  setname(e.target.value);
}

const inputStyle ={
  border: "none",
  borderBottom: "2px dotted",
  outline: "none",
  padding: "0.35rem 0",
}
  return (
    <div className='container text-center'>
      


      <Title classes={"title"} text={name}/>
      <Title classes={"title-main"} text={!date ? "DoB ": date}/>

      
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
      Totam corrupti quae at omnis, esse ipsa quas deleniti ad eos nihil alias? Dignissimos cumque illum atque! Ea ducimus optio itaque ab! Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
      Alias voluptates quos nobis error quisquam commodi maxime reprehenderit sapiente, corporis aspernatur magnam optio totam dolor culpa consectetur deserunt accusantium nostrum tempore?</p>

      <footer className='d-flex' style={{justifyContent:"space-around" , position: "relative" , top: "40vh"}}>
      <input type="date" value={date} onChange={handleDateChange} style={inputStyle} />
      <input type="text" value={name} onChange={handleNameChange} style={inputStyle} />

      </footer>

      
      
    </div>
  )
}

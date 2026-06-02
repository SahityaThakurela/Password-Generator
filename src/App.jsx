import { useCallback, useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(8);
  const [number, setnumber] = useState(false);
  const [symbol, setsymbol] = useState(false);
  const [pass, setpass] = useState("");
  const passwordRef = useRef(null) // initialize

  const passwordgenerator = useCallback (() => {
      let password = "";
      let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

      if(number) str += "1234567890"
      if(symbol) str += "!@#$%^&*()_-+=₹~"

      for (let index = 1; index <= length; index++) {
        let char = Math.floor(Math.random()*str.length);
        password += str.charAt(char);
      }
      setpass(password)
  }, [length,number,symbol]) //why setpass passes here instead of pass ?

  const copypasswordtoclipboard = useCallback (()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(pass)
  },[pass])

  useEffect(() => {
    passwordgenerator()
  },[length,number,symbol,passwordgenerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-2 my-8 text-white bg-blue'>
        Password Generator
        <div className='flex shadow rounded-lg overflow-hidden py-2 mb-4'>
          <input 
          type="text"
          value={pass}
          className='w-full py-1 px-3 outline-none rounded-lg text-black bg-white'
          placeholder='password'
          readOnly
          ref={passwordRef}
          />
          <button 
          onClick={copypasswordtoclipboard}
          className='outline-none text-white bg-green-400 px-3 py-0.5 shrink-0'>Copy</button>
        </div>
        <div className='flex text-sm gap-x-3'>
            <input 
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setlength(e.target.value)}}
            />
            <label>length : {length}</label>
            <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox"
          defaultChecked={setnumber}
          id="numberinput"
          onClick={() => {setnumber((prev) => !prev);         // ye mast h
          }}
          />
          <label htmlFor="numberInput">Characters</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input 
          type="checkbox"
          defaultChecked={setsymbol}
          id="characterInput"
          onClick={() => {setsymbol((prev) => !prev);         // ye mast h
          }}
          />
          <label htmlFor="characterInput">symbol</label>
        </div>
        </div>
      </div>
    </>
  )
}

export default App

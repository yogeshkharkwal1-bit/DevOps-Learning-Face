import { useState } from "react"

interface OrderFormProps{
    onSubmit(order:{name:string ; cups:number}) :void
}
export  function OrderForm({onSubmit}:OrderFormProps) {

const [name,setName] = useState <string>("")
const [cups,setCups] = useState <number>()

const handleSubmit = (e:React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault ();
    onSubmit({name,cups})
}

  return (
    <form onSubmit={handleSubmit}>
        <label>Chai Name</label>
        <input
            placeholder="Please enter your chai name" 
            value = {name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>setName(e.target.value)}
        />

        <label>Cups </label>
        <input 
            placeholder="Please enter the Quantity" 
            type="number"
            value = {cups}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>setCups(Number(e.target.value) || 0)}
        />

        <button type="submit">Submit</button>
    </form>
  )
}

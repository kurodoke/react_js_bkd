import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { CardContent, CardHeader } from "./components/ui/card"

function Nama() {
  let nama = ["yuli", "agus", "keke", "cece", "dede", "lala", "dio"]

  const listNama = nama.map((n) => <li>{n}</li>)

  return <ul>{listNama}</ul>
}

function Hello() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (active) alert("Hello React")
  }, [active])

  function handleClick() {
    setActive(!active)
  }

  return (
    <Button className="mt-2" onClick={handleClick}>
      Hello
    </Button>
  )
}


function Login({setLogin}){
  
  function handleClick(){
    setLogin(true)
  }

  return <Button onClick={handleClick}>Login (Klik dulu)</Button>
}


export function App() {
  const [isLogin, setLogin] = useState(false);

  return (
    <div className="flex min-h-svh p-6">
      <Login setLogin={setLogin}></Login>
      {isLogin ? (
              <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <Nama></Nama>
        </div>
        <div className="font-mono text-xs text-muted-foreground">
          <Hello></Hello>
        </div>
      </div>

      ) : ""}
    </div>
  )
}

export default App

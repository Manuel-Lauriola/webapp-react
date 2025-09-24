import Header from "./Header"
import { Outlet } from "react-router-dom"


function DettaglioFilm() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default DettaglioFilm
/* Original App implementation.
import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <>
      <nav className=" bg-cyan-800 p-4">
        <div className=" flex items-center justify-between mx-auto">

          <div className=" text-white text-2xl font-semibold px-5">
            <Link to="" className=' text-cyan-50'>Media World</Link>
          </div>

          <div className=" space-x-6">
            <Link to="/" className=' text-cyan-50 hover:text-blue-100'>Home</Link>
            <Link to="/about" className=' text-cyan-50 hover:text-blue-100'>About</Link>
            <Link to="/contact" className=' text-cyan-50 hover:text-blue-100'>Contact</Link>
            <Link to="/createNews" className=' text-cyan-50 hover:text-blue-100'>Create</Link>
          </div>
        </div>
      </nav>

      <div className=" p-5 h-screen ">
        <Outlet/>
      </div>
    </>
  )
}

export default App
*/

import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <div className="flex min-h-dvh flex-col">
      <nav className="shrink-0 bg-cyan-800 p-4">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3">

          <div className="text-2xl font-semibold text-white sm:px-5">
            <Link to="" className=' text-cyan-50'>Media World</Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/" className=' text-cyan-50 hover:text-blue-100'>Home</Link>
            <Link to="/about" className=' text-cyan-50 hover:text-blue-100'>About</Link>
            <Link to="/contact" className=' text-cyan-50 hover:text-blue-100'>Contact</Link>
            <Link to="/createNews" className=' text-cyan-50 hover:text-blue-100'>Create</Link>
          </div>
        </div>
      </nav>

      <main className="flex flex-1 flex-col p-5">
        <Outlet />
      </main>
    </div>
  )
}

export default App

import './App.css'
import { Link, useRoutes } from 'react-router'


import ReadTable from './pages/ReadTable'
import CreateEntry from './pages/CreateEntry'
import EditEntry from './pages/EditEntry'

function App() {

   // set up routes
  let element = useRoutes([
    {path: "/"        , element: <ReadTable />},
    {path: "/edit/:id", element: <EditEntry />},
    {path: "/new"     , element: <CreateEntry />}
  ]);

  return (
    <>
      <div className='header'>
        <Link to='/'><div className='header-item'>Estate</div></Link>
        <Link to='/new'><div className='header-item'>Add asset</div></Link>
      </div>
      <div className='page'>
        {element}
      </div>
    </>
  )
}

export default App

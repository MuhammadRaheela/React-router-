import React from 'react'
import Home from '../components/Home'
import About from '../components/About'
import Main from '../components/Main'
import FOUNDNOT from '../components/FOUNDNOT'
import { Route,Routes } from 'react-router-dom'

const Router = () => {
  return (
    <>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/About' element={<About/>}></Route>
      <Route path='/Main' element={<Main/>}></Route>
      <Route path='/FOUNDNOT' element={<FOUNDNOT/>}></Route>


     </Routes>
     

    </>
  )
}

export default Router










// import React from 'react'
// import Home from '../components/Home'
// import { Route,Routes } from 'react-router-dom'
// import About from '../components/About'
// import FOUNDNOT from '../components/FOUNDNOT'

//  function Router() {
//   return (
//     <>
//       <Routes>
//         <Route path='/' element={<Home/>}></Route>
//         <Route path='/About' element={<About/>}></Route>
//         <Route path='/FOUNDNOT' element={<FOUNDNOT/>}></Route>
//       </Routes>
//     </>
//   )
// }

// // export default Router





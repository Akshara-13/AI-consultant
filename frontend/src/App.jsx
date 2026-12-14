import {BrowserRouter,Routes,Route} from 'react-router-dom'

import Home from './components/Home'

import Chart from './components/Chart'

const App=()=>{
    return(
        <>
        <BrowserRouter>
         <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/chart' element={<Chart/>}/>
         </Routes>
        </BrowserRouter>
        </>
    )
}
export default App
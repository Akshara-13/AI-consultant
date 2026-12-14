import { CgProfile } from "react-icons/cg";

import './index.css'

const List=props=>{
    const {details}=props
    return(
        <li className="list-element">
                       <div className="list-card">
                         <CgProfile className="list-image"/>
                        <p className="list-paragraph">{details.question}</p>
                        </div>
                    </li>
    )
}
export default List
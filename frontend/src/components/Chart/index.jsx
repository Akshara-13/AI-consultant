import { Component } from "react";

import Header from "../Header";

import List from '../Query'

import './index.css'

class Chart extends Component{
    state={inputValue:'',questionList:[]}

    onChangeInput=event=>{
        this.setState({inputValue:event.target.value})
    }

    onClickSendBtn=()=>{
         const {inputValue,questionList}=this.state
         const data={id:questionList.length+1,
            question:inputValue}
         this.setState(prevState=>({inputValue:'',questionList:[...prevState.questionList,data]}))
    }

    render(){
        const {inputValue,questionList}=this.state
        return(
            <div className="chart-container">
                <Header/>
               <div className="chart-card">
                <ul className="list-container">
                    {questionList!==0? questionList.map(each=><List details={each} key={each.id}/>):null}
                </ul>
                <div className="input-container">
                    <input className="input-element" type='text' value={inputValue} onChange={this.onChangeInput} placeholder="Ask about products,Policies,support..."/>
                    <button className="send-btn" onClick={this.onClickSendBtn}>Send</button>
                </div>
               </div>

            </div>
        )
    }
}

export default Chart
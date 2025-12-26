import React from 'react'

function Message({question,ans}) {
  return (
    <div>
        <div style={{height:'30px',width:"100%",backgroundColor:'#007bff'}}>
             {question}
        </div>
        <div style={{height:'100px',width:"100%",overflow:'auto'}}>
             <p>{ans}</p>
        </div>
    </div>
  )
}

export default Message
import React, { use, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [inputid, setInputId] = useState('');
    const [inputPw, setInputPw] = useState('');
    
    const nav = useNavigate();
    const tryLogin = () => {
        axios.post('http://localhost:3000/login', {
            inputId : inputid,
            inputPw : inputPw
        })
        .then((res)=>{
            console.log(res);
            if(res.data.result == 1){
                // 성공
                // storage : 브라우저 저장공간
                window.localStorage.setItem('nick', res.data.nick)
                window.localStorage.setItem('user_id', res.data.id)
                nav('/')
            }
            else{
                // 실패
            }
        })
        .catch((err)=>{
            console.error(err);
        });
    }
  return (
    <div>
        <h1>Login 페이지</h1>
        ID : <input onChange={(e)=>setInputId(e.target.value)}/>
        <br />
        PW : <input onChange={(e)=>setInputPw(e.target.value)}/>
        <br />
        <button onClick={tryLogin}>로그인 시도</button>
    </div>
  )
}

export default Login
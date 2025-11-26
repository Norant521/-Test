import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Board = () => {
  const [boardList, setBoardList] = useState([]);
  const [delList, setDelList] = useState('')

  const btndel = () => {
    axios.delete('http://localhost:3000/boards/'+delList)
        .then((res)=>{
            console.log(res)
            if(res.data == 1){
                alert('삭제됨!')
                window.location.href='/board'
            }
            else{
                alert('실패')
            }
             
        })
        .catch((err)=>{
            console.error(err)
            alert('실패함')
        })
  }

  // 맨처음 (사용자에게 보여졌을 때)
  // state 값이 바뀔 때
  useEffect(() => {
    // 게시물 데이터를 가지고 오기
    axios.get('http://localhost:3000/boards')
      .then((res) => {
        setBoardList(res.data);
      })
      .catch((err) => {
        console.error('게시글 불러오기 실패:', err);
      });
  }, [delList]);

    axios.delete

  return (
    <div>
      <h1>게시판</h1>
      <table border="1">
        <thead>
          <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성자</th>
          </tr>
        </thead>
        <tbody>
          {boardList.map((item, index) => (
            <tr key={index}>
              <td>{item.board_Num}</td>
              <td>{item.title}</td>
              <td>{item.user_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
      삭제할 번호 입력 : <input onChange={(e)=>setDelList(e.target.value)}/>
      <button onClick={btndel}>삭제</button>
    </div>
  );
};

export default Board;

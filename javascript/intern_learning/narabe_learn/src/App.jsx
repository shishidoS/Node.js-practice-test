import React, { useState, useCallback } from 'react'
import { useSpring, animated } from '@react-spring/web'
import "./styles.css";
import Asobi from "./asobi";
import Tweet from "./tweets";

// TweetInputコンポーネントを定義
function TweetInput({ addTweet }) {
  const textareaRef = React.useRef(null);

  const sendTweet = useCallback(() => {
    if(textareaRef.current && textareaRef.current.value.trim()) {
      addTweet({
        id: new Date().getTime(),
        icon: '☠️',
        displayName: 'ミスター死',
        accountName: 'mrdeath',
        content: textareaRef.current.value
      });
      // 送信後にテキストエリアをクリア
      textareaRef.current.value = '';
    }
  }, [addTweet]);

  return (
    <div className="tweet-input-container">
      <div>
        <textarea 
          className="tweet-textarea" 
          ref={textareaRef}
          placeholder="今何してる？"
          rows={3}
        />
      </div>
      <div>
        <button onClick={sendTweet} className="send-tweet">
          📤 Tweet
        </button>
      </div>
    </div>
  );
}

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  const [clickedSquare, setClickedSquare] = useState(-1);
  
  const boardAnimation = useSpring({
    transform: clickedSquare >= 0 ? 'scale(1.02)' : 'scale(1)',
    config: { tension: 300, friction: 10 }
  });

  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    setClickedSquare(i);
    setTimeout(() => setClickedSquare(-1), 200);
    
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <animated.div style={boardAnimation}>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </animated.div>
  );
}

export default function Game() {
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [tweets, setTweets] = useState([
    {
      id: 0,
      icon: '🌽',
      displayName: 'もろこし太郎',
      accountName: 'morokoshi',
      content: '今日も1日もろこしがうまい'
    },
    {
      id: 1,
      icon: '🦐',
      displayName: 'エビデンス',
      accountName: 'evidence',
      content: 'かにみそたべたい'
    }
  ]);
  
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setXIsNext(!xIsNext);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    setXIsNext(nextMove % 2 === 0);
  }

  const addTweet = useCallback((tweet) => {
    setTweets(prev => [tweet, ...prev]);
  }, []);

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0 && move !== currentMove) {
      description = '過去に戻る #' + move;
      return (
        <li key={move}>
          <button className="sq" onClick={() => jumpTo(move)}>{description}</button>
        </li>
      );
    } else if(move === 0) {
      description = 'ゲーム開始前に戻る';
      return (
        <li key={move}>
          <button className="sq" onClick={() => jumpTo(move)}>{description}</button>
        </li>
      );
    }
    if (move === currentMove) {
      return (
        <li key={move}>
          <button className="sq" onClick={() => jumpTo(move)}>
            現在の手番 #{move} ({xIsNext ? 'X' : 'O'}の番)
          </button>
        </li>
      );
    }
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        <Asobi />
        
        {/* Tweet機能 */}
        <div className="twitter-section">
          <h3> 4ちゃんねる</h3>
          <TweetInput addTweet={addTweet} />
          <div className="tweets-list">
            {tweets.map(tweet => (
              <Tweet
                key={tweet.id}
                icon={tweet.icon}
                displayName={tweet.displayName}
                accountName={tweet.accountName}
                content={tweet.content}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}


/*function App() {
  return (
    <div className="app">
      <Game />
    </div>
  );
} */

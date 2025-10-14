import { useState, useRef } from "react"
import "./styles.css";

// @mui material components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

function TabsSimple() {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabType = (event, newValue) => setActiveTab(newValue);

  return (
    <Container>
      <Grid container item justifyContent="center" xs={12} lg={4} mx="auto">
        <AppBar position="static">
          <Tabs value={activeTab} onChange={handleTabType}>
            <Tab label="ON" />
            <Tab label="OFF" />
          </Tabs>
        </AppBar>
      </Grid>
    </Container>
  );
}


function Header({ isDark, onToggleTheme }) {
  return (
    <header className="header">
      <h2>React学習</h2>
      <button onClick={onToggleTheme}>
        {isDark ? '🍣' : '🍜'} 切替
      </button>
    </header>
  );
}

const Canvas = (props) => {
  const { width, height } = props
  let canvasRef = useRef(null);
  let mouseX = null;
  let mouseY = null;

  const getContext = () => {
    const canvas = canvasRef.current;
    return canvas.getContext('2d');
  };

  const OnClick = (e) => {
    if (e.button !== 0) { return; }
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(e.clientX - rect.left);
    const y = Math.floor(e.clientY - rect.top);
    Draw(x, y);
  }

  const OnMove = (e) => {
    if (e.buttons !== 1) { return; }
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(e.clientX - rect.left);
    const y = Math.floor(e.clientY - rect.top);
    Draw(x, y);
  }

  const DrawEnd = (e) => {
    mouseX = null;
    mouseY = null;
  }

  const Draw = (x, y) => {
    const ctx = getContext();
    ctx.beginPath();
    ctx.globalAlpha = 1.0;
    if (mouseX === null || mouseY === null) {
      ctx.moveTo(x, y);
    } else {
      ctx.moveTo(mouseX, mouseY);
    }
    ctx.lineTo(x, y);
    ctx.lineCap = "round";
    ctx.lineWidth = 3;
    ctx.strokeStyle= "#000000";
    ctx.stroke();
    mouseX = x;
    mouseY = y;
  }

  const Reset = () => {
    const ctx = getContext();
    ctx.clearRect(0, 0, width, height);
  }

  return (
    <section className="canvas-section">
      <div className="canvas-container">
        <canvas 
          onMouseDown={OnClick}
          onMouseMove={OnMove}
          onMouseUp={DrawEnd}
          onMouseOut={DrawEnd}
          ref={canvasRef}
          width={width}
          height={height}
          style={{ border: '2px solid #333', borderRadius: '8px' }}
        />
      </div>
      <div className="canvas-controls">
        <button onClick={Reset} className="reset-btn">🗑️ リセット</button>
      </div>
    </section>
  );
}

export default function Home() {
  const [isDark, setIsDark] = useState(true)

  return (
    <div className={isDark ? "dark asobi-container" : "asobi-container"}>
      <div className="asobi-content">
        <Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />
        <Canvas width={400} height={300} />
        <TabsSimple />

        <main className="dashboard">
          <div>
            <h1>🎨 React学習お絵描きキャンバス</h1>
          </div>
        </main>
      </div>
    </div>
  )
}
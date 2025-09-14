import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { TodoParent } from './components/TodoParent.tsx'
import { Stack } from '@mui/material'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* // 画面全体を占めるコンテナ */}
    <Stack
      direction="column"
      justifyContent="flex-start"
      sx={{ height: '100vh', border: '1px solid gray' }} // 例として、高さを画面全体に設定
    >
      <Stack
        direction="row"
        justifyContent="center"
        alignItems="center"
        sx={{
          width: '100%',
          height: 64,
          bgcolor: 'primary.main',
          color: 'white'
        }}>
        <div>ヘッダー</div>
      </Stack>
      <TodoParent />
    </Stack>
  </StrictMode>,
)

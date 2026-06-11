import { useState } from 'react'
import './App.css'

import OverlapProblem from './overlap-word/components/OverlapProblem'
import CalculationProblem from './calculation/components/CalculationProblem'

function App() {
  const [selectedProblem, setSelectedProblem] = useState('overlap')

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          margin: '24px 0',
        }}
      >
        <button
          type="button"
          onClick={() => setSelectedProblem('overlap')}
          style={{
            padding: '12px 20px',
            fontSize: '16px',
            fontWeight: selectedProblem === 'overlap' ? '700' : '400',
            cursor: 'pointer',
          }}
        >
          겹쳐진 단어 문제
        </button>

        <button
          type="button"
          onClick={() => setSelectedProblem('calculation')}
          style={{
            padding: '12px 20px',
            fontSize: '16px',
            fontWeight: selectedProblem === 'calculation' ? '700' : '400',
            cursor: 'pointer',
          }}
        >
          숫자 계산 문제
        </button>
      </div>

      {selectedProblem === 'overlap' ? (
        <OverlapProblem />
      ) : (
        <CalculationProblem />
      )}
    </div>
  )
}

export default App

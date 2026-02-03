import { useState } from 'react'
import styles from './App.module.css'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [imc, setImc] = useState(null)
  const [classificacao, setClassificacao] = useState('')

  function calcularIMC(e) {
    e.preventDefault()

    const alturaNum = parseFloat(altura)
    const pesoNum = parseFloat(peso)

    if (!alturaNum || !pesoNum) {
      alert('Preencha todos os campos corretamente')
      return
    }

    const resultadoIMC = pesoNum / (alturaNum * alturaNum)
    setImc(resultadoIMC.toFixed(2))

    if (resultadoIMC < 18.5) {
      setClassificacao('Abaixo do peso')
    } else if (resultadoIMC < 25) {
      setClassificacao('Peso normal')
    } else if (resultadoIMC < 30) {
      setClassificacao('Sobrepeso')
    } else if (resultadoIMC < 35) {
      setClassificacao('Obesidade grau I')
    } else if (resultadoIMC < 40) {
      setClassificacao('Obesidade grau II')
    } else {
      setClassificacao('Obesidade grau III')
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calculadora de IMC</h1>

      <form onSubmit={calcularIMC}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Altura (m)</label>
          <input
            className={styles.input}
            type="number"
            step="0.01"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Peso (kg)</label>
          <input
            className={styles.input}
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
        </div>

        <button className={styles.button} type="submit">
          Calcular
        </button>
      </form>

      {imc && (
        <div className={styles.resultado}>
          <p className={styles.resultadoText}>
            <strong>IMC:</strong> {imc}
          </p>
          <p className={styles.resultadoText}>
            <strong>Classificação:</strong> {classificacao}
          </p>
        </div>
      )}
    </div>
  )
}

export default App

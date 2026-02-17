import { useState } from "react"

const PasswordStrength = () => {
  const [validate, setValidate] = useState("")
  const [result, setResult] = useState("")

  const onChangeInput = (event) => {
    setValidate(event.target.value)
  }

  const onClickValidate = () => {
    let hasUpper = /[A-Z]/.test(validate)
    let hasLower = /[a-z]/.test(validate)
    let hasNumber = /\d/.test(validate)
    let hasSpecialCharacter = /[^A-Za-z\d]/.test(validate)

    const count =
      (hasUpper ? 1 : 0) +
      (hasLower ? 1 : 0) +
      (hasNumber ? 1 : 0) +
      (hasSpecialCharacter ? 1 : 0)

    if (count === 4) {
      setResult("Level 3 (Strong Password)")
    } else if (count === 3) {
      setResult("Level 2 (Medium Password)")
    } else if (count === 2) {
      setResult("Level 1 (Fair Password)")
    } else {
      setResult("Weak Password")
    }
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Password Strength Checker</h1>
      <p>Create a password with uppercase, lowercase, numbers, and special characters</p>
      <div style={{ marginTop: "20px" }}>
        <input
          value={validate}
          type="password"
          onChange={onChangeInput}
          placeholder="Enter your password"
          style={{ padding: "8px", width: "250px", fontSize: "16px" }}
        />
        <button 
          onClick={onClickValidate}
          style={{ padding: "8px 16px", marginLeft: "10px", cursor: "pointer" }}
        >
          Check Strength
        </button>
        <p style={{ marginTop: "15px", fontSize: "18px", fontWeight: "bold" }}>
          Result: {result}
        </p>
      </div>
    </div>
  )
}

export default PasswordStrength
import React, {useState} from 'react'
import axios from 'axios' 

const Register = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('') 

  const [error, setError] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegistration = async (e) => {
    setLoading(true)  

    e.preventDefault()
    // Here you would typically send the registration data to your backend API
    // For example, using fetch or axios to make a POST request to your registration endpoint
    // You can also add validation and error handling as needed
    const userData = {
      username,
      email,
      password
    }
    try {

      const response = await axios.post('http://127.0.0.1:8000/api/v1/register/', userData)
      console.log('response.data==>', response.data)
      console.log('Registration successful')
      setError({}) // Clear any previous errors on successful registration
      setSuccess(true) // Set success state to true

    }catch (error) {
      setError(error.response.data) 
      console.error('Registration failed:', error.response.data)
    }finally {
      setLoading(false)
    }
  }


  return (
    <>
    <div className='container'> 

      <div className='row justify-content-center ' style={{height: "80vh"}}>
        <div className='col-md-6  bg-light-dark p-5 rounded-3'>

          <h3 className='text-light text-center mb-4'>Create an Account</h3>
          <form onSubmit={handleRegistration}>
            <div className='mb-5'>
            <input type="text" className='form-control' placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)}/>
            <small>{error.username && <div className='text-danger'>{error.username}</div>}</small>
            </div>
            <div className='mb-5'>
              <input type="email" className='form-control' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}/> 
              <small>{error.email && <div className='text-danger'>{error.email}</div>}</small>
            </div>
            <div className='mb-3'>
              <input type="password" className='form-control' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}/> 
              <small>{error.password && <div className='text-danger'>{error.password}</div>}</small>
            </div>

              {success && <div className='alert alert-success'>Registration successful! You can now log in.</div> }
              {loading ? (
                <button type='submit' className='btn btn-info d-block mx-auto' disabled>Please wait...</button>
              ) :(
                <button type='submit' className='btn btn-info d-block mx-auto'>Register</button>
        
              )}
            
            </form>
        </div>

      </div>

    </div>
    </>
  )
}

export default Register
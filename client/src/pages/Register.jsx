import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div>
      <h2>Create Your Account</h2>
      <form>
        <div>
          <label>Username:</label>
          <input type="text" placeholder="Choose a username" />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" placeholder="Enter your email" />
        </div>
        <div>
          <label>Password:</label>
          <input type="password" placeholder="Create a password" />
        </div>
        <button type="submit">Register</button>
      </form>
      <p>Already have an account? <Link to="/login">Login here</Link></p>
    </div>
  );
};

export default Register;
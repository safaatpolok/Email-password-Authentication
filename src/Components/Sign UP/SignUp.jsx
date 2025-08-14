import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth } from "../Register/firebase.init";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";


const SignUp = () => {
  const [success, setSuccess] = useState('false');

  const [errorMessage, setErrorMassage] = useState('');

  const [showPassword, setShowPassword] = useState(false)



  const handleSignUp = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const name = e.target.name.valuel;
    const photo = e.target.photo.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;
    console.log(email, password, name, photo, terms);
    // reset error and status
    setErrorMassage('');
    setSuccess(false);

    if (!terms) {
      setErrorMassage('Please accept Out terms and conditions.')
      return;
    }

    if (password.length < 6) {
      setErrorMassage('Password should be 6 character or longer');
      return;
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setErrorMassage('at least one uppercase one lowercase at least one number and at least one special character and the length has to be at least 6 characters')
      return;
    }
    // create user with email and password
    createUserWithEmailAndPassword(auth, email, password)
      .then(result => {
        console.log(result.user);
        setSuccess(true);

        //send verification email address
        sendEmailVerification(auth.currentUser)
          .then(() => {
            console.log('Verification email sent')
          });
        //updaten profile name and photo url
        const profile = {
          displayName: name,
          photoURL: photo
        }
        updateProfile(auth.currentUser, profile)
          .then(() => {
            console.log('user profile update')
          })
          .catch(error => console.log('User profile update error'));


      })
      .catch(error => {
        console.log('ERROR', error.message);
        setErrorMassage(error.message)
        setSuccess(false);

      })
  }

  return (



    <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
      <h3 className="text-3xl ml-4 font-bold">Sign Up now!</h3>
      <form onSubmit={handleSignUp} className="card-body">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input type="email" name="email" placeholder="email" className="input input-bordered" required />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Name</span>
          </label>
          <input type="text" name="name" placeholder="name" className="input input-bordered" required />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Photo</span>
          </label>
          <input type="text" name="photo" placeholder="photo url" className="input input-bordered" required />
        </div>
        <div className="form-control relative">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="password"
            className="input input-bordered" required />
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="btn btn-xs absolute right-8 top-7">
            {
              showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>
            }
          </button>

          <label className="label">
            <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
          </label>
        </div>
        <div className="form-control">
          <label className="label cursor-pointer">
            <input type="checkbox" name='terms' className="checkbox" />
            <span className="label-text">Accept Terms and Condition</span>

          </label>
        </div>

        <div className="form-control mt-6">
          <button className="btn btn-primary">Sign Up</button>
        </div>
      </form>
      {
        errorMessage && <p className="text-red-600">{errorMessage}</p>
      }
      {
        success && <p className='text-green-600'>Sign up is Successful</p>
      }
      <p className="m-2">
        Already have an account? Please <Link to="/login">Login</Link> </p>
    </div>


  );
};

export default SignUp;
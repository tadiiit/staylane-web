import {useState} from 'react';
import {Link} from 'react-router-dom';
import useSeo from '../../hooks/useSeo.js';
import {authenticate} from '../../features/authentication/authService.js';
import './auth.css';

const pages={login:['Log in',['Email','Password']],register:['Create a business account',['Your name','Business name','Email','Password','Confirm password']],'forgot-password':['Forgot password',['Email']],'reset-password':['Set a new password',['Password','Confirm password']],'verify-email':['Verify your email',['Verification code']]};

export default function AuthForm({mode}){
  const [title,fields]=pages[mode];
  const [show,setShow]=useState(false),[state,setState]=useState({loading:false,error:'',done:''});
  useSeo(title,title+' for your StayLane account.');
  const needsRules=mode==='register'||mode==='reset-password';
  async function submit(e){
    e.preventDefault();
    const d=Object.fromEntries(new FormData(e.target));
    if(needsRules&&!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(d.Password))return setState({error:'Use at least 8 characters with a letter and a number.'});
    if('Confirm password' in d&&d.Password!==d['Confirm password'])return setState({error:'The two passwords do not match.'});
    setState({loading:true});
    try{await authenticate(mode,d);setState({done:'Done.'})}catch(err){setState({error:err.message})}
  }
  return <section className="w auth"><h1>{title}</h1><form onSubmit={submit}>
    {fields.map(f=><label key={f}>{f}<input name={f} required type={f.toLowerCase().includes('password')?(show?'text':'password'):f==='Email'?'email':'text'}/></label>)}
    {fields.some(f=>f.includes('assword'))&&<button type="button" aria-pressed={show} onClick={()=>setShow(!show)}>{show?'Hide':'Show'} password</button>}
    {needsRules&&<p>At least 8 characters, with a letter and a number.</p>}
    <button className="pri" disabled={state.loading}>{state.loading?'Please wait…':title}</button>
    <p role="alert">{state.error}</p><p role="status">{state.done}</p></form>
    <p className="row"><Link to="/login">Log in</Link><Link to="/register">Register</Link><Link to="/forgot-password">Forgot password</Link></p></section>;
}

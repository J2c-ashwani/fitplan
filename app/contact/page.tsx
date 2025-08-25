
import Header from '../../components/Header'; import Footer from '../../components/Footer';
export default function Contact(){ return (
  <main>
    <Header/>
    <div className='max-w-3xl mx-auto p-6'>
      <h1 className='text-2xl font-bold mb-4'>Book a Consultation</h1>
      <form id='consultation' className='grid gap-3'>
        <input name='name' placeholder='Full name' className='p-3 border rounded' required/>
        <input name='email' placeholder='Email' className='p-3 border rounded' required/>
        <input name='mobile' placeholder='Mobile' className='p-3 border rounded' required/>
        <input name='condition' placeholder='Health Condition' className='p-3 border rounded' required/>
        <textarea name='message' placeholder='Message' className='p-3 border rounded'></textarea>
        <button type='submit' className='bg-[#2ecc71] text-white py-3 rounded'>Pay & Book ₹500</button>
      </form>
      <div id='msg' className='mt-4'></div>
    </div>
    <Footer/>
    <script dangerouslySetInnerHTML={{__html: `(function(){document.getElementById('consultation').addEventListener('submit', async function(e){e.preventDefault(); const f=new FormData(e.target); const body=Object.fromEntries(f.entries()); try{ await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}); const r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount:500,name:body.name,email:body.email,mobile:body.mobile})}); const d=await r.json(); const options={key:d.keyId,amount:d.order.amount,currency:d.order.currency,order_id:d.order.id,name:'FitPlan India',handler:async function(resp){ await fetch('/api/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign(body,resp))}); document.getElementById('msg').innerText='Thank you! Your consultation request has been submitted.'}}; var rzp=new Razorpay(options); rzp.open(); }catch(err){document.getElementById('msg').innerText='Error: '+err.message}})})();`}}></script>
  </main>
) }
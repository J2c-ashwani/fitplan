
export default function Header(){ return (
  <header className='sticky top-0 bg-white border-b z-50'>
    <div className='max-w-6xl mx-auto flex items-center justify-between p-4'>
      <a className='flex items-center gap-3 font-bold text-2xl text-[#2980b9]' href='/'><span className='w-9 h-9 rounded-lg bg-gradient-to-br from-[#2ecc71] to-[#2980b9]'></span> FitPlan India</a>
      <nav className='flex gap-3 items-center'>
        <a href='/' className='px-3 py-2 rounded-md'>Home</a>
        <a href='/plans' className='px-3 py-2 rounded-md'>Plans</a>
        <a href='/tools' className='px-3 py-2 rounded-md'>Tools</a>
        <a href='/blog' className='px-3 py-2 rounded-md'>Blog</a>
        <a href='/contact' className='px-3 py-2 rounded-md bg-[#2ecc71] text-white rounded-lg'>Book ₹500</a>
      </nav>
    </div>
  </header>
) }
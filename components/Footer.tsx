
export default function Footer(){ return (
  <footer className='bg-[#0b1220] text-[#cbd5e1] mt-10'>
    <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 p-8'>
      <div>
        <div className='flex items-center gap-3 font-bold text-2xl text-[#2980b9]'><span className='w-9 h-9 rounded-lg bg-gradient-to-br from-[#2ecc71] to-[#2980b9]'></span> FitPlan India</div>
        <p className='text-sm mt-2'>Clinically-informed nutrition & fitness guidance for Indian lifestyles.</p>
        <div className='inline-block mt-3 bg-[#ecfdf5] text-[#065f46] px-3 py-1 rounded-full text-sm'>Trusted by 10,000+ users</div>
      </div>
      <div>
        <h4 className='font-semibold'>Company</h4>
        <a href='/privacy' className='block'>Privacy Policy</a>
        <a href='/terms' className='block'>Terms & Conditions</a>
      </div>
      <div>
        <h4 className='font-semibold'>Legal</h4>
        <a href='/disclaimer' className='block'>Disclaimer</a>
        <a href='/sitemap.xml' className='block'>Sitemap</a>
      </div>
    </div>
  </footer>
) }
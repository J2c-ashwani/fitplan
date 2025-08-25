
export default function Hero(){ return (
  <section className='relative hero-bg' style={{backgroundImage:"url('/images/hero.jpg')", minHeight:'68vh'}}>
    <div className='absolute inset-0 bg-gradient-to-b from-[#2980b9]/90 to-[#2ecc71]/90'></div>
    <div className='relative z-10 max-w-6xl mx-auto py-24 text-center text-white px-4'>
      <h2 className='text-lg md:text-2xl font-bold mb-3'>“आने वाले दिनों में हर 3 में से 1 व्यक्ति मोटापे का शिकार होगा – प्रधानमंत्री नरेंद्र मोदी”</h2>
      <h1 className='text-3xl md:text-5xl font-extrabold mb-6'>Personalized Weight Loss Plans for Every Condition</h1>
      <div className='flex gap-3 justify-center'>
        <a href='/contact' className='inline-block bg-[#2ecc71] px-6 py-3 rounded-lg font-semibold'>₹500 Consultation – Start Today</a>
        <a href='/tools' className='inline-block bg-white text-[#0b1220] px-6 py-3 rounded-lg font-semibold'>Try Free Tools</a>
      </div>
    </div>
  </section>
) }
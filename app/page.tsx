
import Header from '../components/Header'; import Hero from '../components/Hero'; import Footer from '../components/Footer';
export default function Page(){ return (
  <main>
    <Header/>
    <Hero/>
    <section className='max-w-6xl mx-auto p-6'>
      <div className='grid md:grid-cols-3 gap-6'>
        <div className='p-4 border rounded-lg'><h3 className='text-xl font-semibold'>10,000+</h3><p className='text-sm text-gray-600'>Happy Users</p></div>
        <div className='p-4 border rounded-lg'><h3 className='text-xl font-semibold'>4.9/5</h3><p className='text-sm text-gray-600'>Average Rating</p></div>
        <div className='p-4 border rounded-lg'><h3 className='text-xl font-semibold'>12+</h3><p className='text-sm text-gray-600'>Certified Coaches</p></div>
      </div>
    </section>
    <section className='max-w-6xl mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-4'>Featured Categories</h2>
      <div className='grid md:grid-cols-4 gap-6'>
        <a className='block p-4 border rounded-lg' href='/plans/hypothyroidism'><h3 className='font-semibold'>Hypothyroidism Weight Loss</h3></a>
        <a className='block p-4 border rounded-lg' href='/plans/pcos'><h3 className='font-semibold'>PCOS Weight Loss</h3></a>
        <a className='block p-4 border rounded-lg' href='/plans/diabetes'><h3 className='font-semibold'>Diabetes Weight Loss</h3></a>
        <a className='block p-4 border rounded-lg' href='/plans/obesity'><h3 className='font-semibold'>Obesity & General</h3></a>
      </div>
    </section>
    <Footer/>
  </main>
) }
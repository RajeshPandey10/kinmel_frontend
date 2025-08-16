import React from 'react'

const Home = () => {
  return ( 
    <>
 <div>
  <section className="relative bg-gray-100">
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center">
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl md:text-5xl font-extrabold">Run the Game</h2>
        <p className="text-lg text-gray-600">Discover the latest Nike Air Max collection—designed for comfort and performance.</p>
        <a href="#" className="inline-block bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">Shop Now</a>
      </div>
      <div className="md:w-1/2 mt-10 md:mt-0">
        <img src="https://images.unsplash.com/photo-1718309602791-8f3cc83840b7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Nike Air Max" className="w-full rounded shadow-lg" />
      </div>
    </div>
  </section>
  {/* Featured Products */}
  <section className="max-w-7xl mx-auto px-4 py-16">
    <h3 className="text-2xl font-bold mb-8">Featured Products</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      <div className="bg-white rounded shadow hover:shadow-lg transition">
        <img src="https://images.unsplash.com/photo-1626379616459-b2ce1d9decbc?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Nike Air Force 1" className="w-full h-64 object-cover rounded-t" />
        <div className="p-4">
          <h4 className="font-semibold text-lg">Nike Air Force 1</h4>
          <p className="text-gray-500 text-sm">Men's Shoe</p>
          <p className="mt-2 font-bold">$90</p>
        </div>
      </div>
      <div className="bg-white rounded shadow hover:shadow-lg transition">
        <img src="https://images.unsplash.com/photo-1640016713197-76fe85053279?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Nike Air Max 90" className="w-full h-64 object-cover rounded-t" />
        <div className="p-4">
          <h4 className="font-semibold text-lg">Nike Air Max 90</h4>
          <p className="text-gray-500 text-sm">Men's Shoe</p>
          <p className="mt-2 font-bold">$120</p>
        </div>
      </div>
      <div className="bg-white rounded shadow hover:shadow-lg transition">
        <img src="https://images.unsplash.com/photo-1713649931645-acc95f0bc6c9?q=80&w=1989&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Nike Pegasus 37" className="w-full h-64 object-cover rounded-t" />
        <div className="p-4">
          <h4 className="font-semibold text-lg">Nike Pegasus 37</h4>
          <p className="text-gray-500 text-sm">Men's Running Shoe</p>
          <p className="mt-2 font-bold">$130</p>
        </div>
      </div>
    </div>
  </section>
</div>

    </>
  )
}

export default Home
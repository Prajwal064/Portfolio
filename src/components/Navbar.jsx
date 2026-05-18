import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between text-center '>
      <div>
        <img src="https://tse1.mm.bing.net/th/id/OIP.NVfmC91cXZclVmv4ML3-bAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" className='h-10 w-10 rounded-full' />
      </div>
      <div className='gap-4 justify-between text-center flex '>
        <h4>About Us</h4>
        <h4>Portfolio</h4>
        <h4>Services</h4>
        <h4>Blog</h4>
      </div>
      <div className='text-right  underline pr-2'>
        <h4>Book A Call</h4>
      </div>
    </div>
  )
}

export default Navbar

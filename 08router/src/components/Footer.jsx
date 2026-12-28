import { NavLink } from "react-router-dom"

function Footer(){
    return(
        <div className="flex md:flex-row flex-col w-full  items-center justify-between">
            <div className="p-2 ml-3">
                <div className="logo w-12">
                    <img src="https://avatars.githubusercontent.com/u/190904736?v=4" alt="" className="w-full h-full cursor-pointer"  />
                </div>
            </div>
            <div className="links flex justify-between gap-12 text-white">
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink>Contact</NavLink>
                <NavLink>Github</NavLink>

            </div>
            <div className="auth p-2 mr-4">
                <button className="border-none bg-blue-900 px-2 py-1 rounded-lg hover:bg-blue-800 cursor-pointer">Sign Up/Login</button>
</div>

        </div>
    )
}
export default Footer
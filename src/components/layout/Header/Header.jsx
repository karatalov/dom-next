import "./Header.css"
import HeaderCenter from "./HeaderCenter"
import HeaderLeft from "./HeaderLeft"
import HeaderRight from "./HeaderRight"

const Header = () => {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <HeaderRight/>
          <HeaderCenter/>
          <HeaderLeft/>
        </div>
      </div>
    </header>
  )
}

export default Header
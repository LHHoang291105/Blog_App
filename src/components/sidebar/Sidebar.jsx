import "./sidebar.css";
const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebarItem">
        <span className="sidebarTitle">ABOUT ME</span>
        <img
          src="https://scontent.fsgn5-10.fna.fbcdn.net/v/t39.30808-6/520285820_122213081858128753_2046216210705094765_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=4Vt04x9J9nIQ7kNvwGozOCz&_nc_oc=AdnlnJBms8LDo3GwdSI3_6ndJBwvj6i538wcdCGjN_9e1A-ufn8pV0tvUhHOg_oEJSI&_nc_zt=23&_nc_ht=scontent.fsgn5-10.fna&_nc_gid=xLEe3nzWlALJSvzcWsr2ng&oh=00_AfUZ1UuRcL1DDcqbBveJTpL_zpRwmg0Eo9PU5akbvm5m0A&oe=68AD0796"
          alt="Anh loi"
        />
        <p>
          “Tài năng, Đẹp trai, Tư duy đỉnh cao”
        </p>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">CATEGORIES</span>
        <ul className="sidebarList">
          <li className="sidebarListItem">Life</li>
          <li className="sidebarListItem">Music</li>
          <li className="sidebarListItem">Style</li>
          <li className="sidebarListItem">Sport</li>
          <li className="sidebarListItem">Tech</li>
          <li className="sidebarListItem">Cinema</li>
        </ul>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">FOLLOW US</span>
        <div className="sidebarSocial">
          <i className="sidebarIcon fab fa-facebook-square"></i>
          <i className="sidebarIcon fab fa-instagram-square"></i>
          <i className="sidebarIcon fab fa-pinterest-square"></i>
          <i className="sidebarIcon fab fa-twitter-square"></i>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

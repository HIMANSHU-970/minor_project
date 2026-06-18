import { FaWallet, FaUser, FaCloudSun, FaTasks } from "react-icons/fa";

function ExpenseSidebar() {
return ( <div className="sidebar"> <h2 className="logo">HIMKA</h2>


  <ul>
    <li>
      <FaTasks /> Tasks
    </li>

    <li>
      <FaCloudSun /> Weather
    </li>

    <li className="active">
      <FaWallet /> Expenses
    </li>

    <li>
      <FaUser /> Profile
    </li>
  </ul>

  <div className="profile-box">
    <div className="avatar">H</div>

    <div>
      <h4>Himanshu</h4>
      <p>Expense Manager</p>
    </div>
  </div>
</div>


);
}

export default ExpenseSidebar;

function ExpenseStats({
totalIncome,
totalExpense,
balance,
totalTransactions,
}) {
return ( <div className="stats-grid"> <div className="stat-card income"> <h4>Income</h4> <h2>₹{totalIncome}</h2> </div>


  <div className="stat-card expense">
    <h4>Expense</h4>
    <h2>₹{totalExpense}</h2>
  </div>

  <div className="stat-card balance">
    <h4>Balance</h4>
    <h2>₹{balance}</h2>
  </div>

  <div className="stat-card total">
    <h4>Transactions</h4>
    <h2>{totalTransactions}</h2>
  </div>
</div>


);
}

export default ExpenseStats;

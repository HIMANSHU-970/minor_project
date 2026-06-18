function TransactionCard({
item,
deleteTransaction,
editTransaction,
}) {
return ( <div className="transaction-card"> <div> <span className="category-tag">
{item.category} </span>


    <h3>{item.title}</h3>

    <p>{item.date}</p>
  </div>

  <div className="transaction-right">
    <h2
      className={
        item.type === "income"
          ? "income-text"
          : "expense-text"
      }
    >
      {item.type === "income"
        ? "+"
        : "-"}
      ₹{item.amount}
    </h2>

    <div className="btn-group">
      <button
        className="edit-btn"
        onClick={() =>
          editTransaction(item)
        }
      >
        Edit
      </button>

      <button
        className="delete-btn"
        onClick={() =>
          deleteTransaction(item.id)
        }
      >
        Delete
      </button>
    </div>
  </div>
</div>


);
}

export default TransactionCard;

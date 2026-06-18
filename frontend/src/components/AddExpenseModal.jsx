function AddExpenseModal({
title,
setTitle,
amount,
setAmount,
category,
setCategory,
type,
setType,
addTransaction,
closeModal,
editId,
}) {
return ( <div className="modal-overlay"> <div className="modal">


    <h2>
      {editId
        ? "Update Transaction"
        : "Add Transaction"}
    </h2>

    <input
      type="text"
      placeholder="Title"
      value={title}
      onChange={(e) =>
        setTitle(e.target.value)
      }
    />

    <input
      type="number"
      placeholder="Amount"
      value={amount}
      onChange={(e) =>
        setAmount(e.target.value)
      }
    />

    <select
      value={type}
      onChange={(e) =>
        setType(e.target.value)
      }
    >
      <option value="expense">
        Expense
      </option>
      <option value="income">
        Income
      </option>
    </select>

    <select
      value={category}
      onChange={(e) =>
        setCategory(e.target.value)
      }
    >
      <option>Food</option>
      <option>Travel</option>
      <option>Shopping</option>
      <option>Bills</option>
      <option>Salary</option>
      <option>Health</option>
    </select>

    <div className="modal-buttons">
      <button onClick={addTransaction}>
        {editId ? "Update" : "Add"}
      </button>

      <button
        className="cancel"
        onClick={closeModal}
      >
        Cancel
      </button>
    </div>

  </div>
</div>


);
}

export default AddExpenseModal;

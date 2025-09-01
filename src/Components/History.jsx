import ExpenseItem from "./ExpenseItem";

const History=(props)=>{
    const{transaction,deleteExpense,editExpense}=props;
    console.log(transaction)
    return(
        <div className="history">
            <h4>History</h4>
            {transaction.map((item)=>{
                return <ExpenseItem key={item.id} item={item} deleteExpense={deleteExpense} editExpense={editExpense}/>
            })}
            
            </div>
        
    )
}
export default History;
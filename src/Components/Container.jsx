import { useEffect, useState } from "react"
import History from "./History"
import ExpenseForm from "./ExpenseForm"
import {toast} from "react-toastify"
import BalanceContainer from "./BalanceContainer"
const INITIAL_EXPENSE=[
    {
        id:1,
        title:"Salary",
        amount:1000
    },
    {
        id:2,
        title:"Rent",
        amount:-800
    }
]
const Container=()=>{
    const[transaction,setTransaction]=useState(INITIAL_EXPENSE)
    const [editItem,setEditItem]=useState(null)
    console.log(editItem)
    const addExpense = async (title, amount) => {
        await fetch("http://localhost:5000/addExpense", {
           
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ title, amount })
        })
        toast.success("Transaction added successfully!")
    }
    
    const getAllExpense=async()=>{
        const response=await fetch("http://localhost:5000/getExpenses");
        const data=await response.json();
        setTransaction(data);
    }
    getAllExpense();
    useEffect(()=>{
        getAllExpense();
    },[]);

    const deleteExpense=(id)=>{
        let res=transaction.filter((txn)=>{
        return txn.id !== id;
    })
    setTransaction(res);
    toast.success("Transaction deleted successfully!")
}
const updateExpense=(id,title,amount)=>{
    const res=transaction.map((txn)=>{
        if(txn.id===id){
            return {id:id,title:title,amount:amount}
        }
        return txn;
    })
    setTransaction(res)
}
const deletetransaction=async(id)=>{
    await fetch("http://localhost:5000/deleteExpense",{
        method:"DELETE",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({id})
    })
    getAllExpense();
}
const editExpense=(item)=>{
    setEditItem(item)
}
 const updatexpense=(async (id,title,amount)=>{
        let result = await fetch("http://localhost:5000/updateExpense",{
            method:"PUT",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({id, title,amount})
        })
        getAllExpense();
    })
    return (
        <div className="container">
            <h2>Expense Tracker</h2>
            <BalanceContainer transaction={transaction}></BalanceContainer>
            <History transaction={transaction} 
                     deleteExpense={deleteExpense}
                     editExpense={editExpense} 
            ></History>
            <ExpenseForm 
            addExpense={addExpense}
            editItem={editItem}
            updateExpense={updateExpense}
            setEditItem={setEditItem}
            ></ExpenseForm>
        </div>
    )
}
export default Container;
const transactions = [
  { id: 1, category: "Food", amount: 50 },
  { id: 2, category: "Transport", amount: 30 },
  { id: 3, category: "Food", amount: 20 },
  { id: 4, category: "Entertainment", amount: 100 }
];

function groupByCategory(transactions){


  //A callback
  return transactions.reduce((result, transaction) => { 

//An initial value
    const category =transaction.category    

//Logic
    if(!result[category]){
    result[category] = [];
    }
    
    result[category].push(transaction);

    return result;
  }, {});   
}

console.log(groupByCategory(transactions));



// const getInfoTypes = (database:any) => {
//     console.log('database', database) 
//     // let list = Object.keys(database)
    

//     Object.keys(database).forEach((item:any) => {
//         console.log('item', database[item]) 
//         let temp:any = []
//         database[item].forEach((row:any) => {
//             let tempRow = {
//                 column : row[0],
//                 type : row[1],
//                 pii : row[2],
//             }
//             temp.push(tempRow)
//         })
//         database[item] = temp
//     })
   
// }


export const mapData = (data) => {
    console.log('data', data);
    let result = data?.data?.result || {};
    
    // Initialize database as an array and dbName as a string
    let database = [];
    let dbName = '';
    
    // Get list of database names
    let databaseList = Object.keys(result);
    console.log('databaseList', databaseList);
    let i=0;
    // Iterate over each database in the list
    for (let databaseName of databaseList) {
        i++;
        console.log('databaseName', databaseName);
        // Get the database object (e.g., { "Users": [...], "Employees": [...] })

        let dbData = result[databaseName];
        console.log('dbData', dbData);
        
        // Iterate over tables in the database
        for (let tableName in dbData) {
            // Append each row (e.g., { column_name: "email" }) to database array
            database.push(dbData[tableName]);
            console.log(`Table ${tableName} rows`, dbData[tableName]);
        }
        
        // Concatenate database names
        dbName += (dbName ? ',' : '') + databaseName;
        console.log('database', database);
    }
    
    console.log('databaseName', dbName);
    console.log('database', database);
    
    // Optionally, uncomment to include infoTypes if needed
    // let infoTypes = getInfoTypes(database);
    // console.log('infoTypes', infoTypes);
    
    return database;
};
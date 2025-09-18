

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

    console.log('data', data)
    let result = data?.data?.result
    let databaseList = Object.keys(result)
    console.log('databaseList', databaseList)
    let database =[]
        for (let databaseName of databaseList) {
                console.log('databaseName', databaseName)
            database = {...database, ...result[databaseName]}
        }

    // Process the
    // let infoTypes = getInfoTypes(database)
    console.log('database', database)

    // console.log('infoTypes', infoTypes)
    return database;
} 
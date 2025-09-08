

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


export const mapData = (data:any) => {

    console.log('data', data)
    let databaseList = Object.keys(data?.result)
    let databaseName = databaseList[0]
    let database = data?.result[databaseName]
    // let infoTypes = getInfoTypes(database)
    console.log('database', database)
    console.log('databaseName', databaseName)
    // console.log('infoTypes', infoTypes)
    return database;
} 
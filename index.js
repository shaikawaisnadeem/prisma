import { PrismaClient } from './generated/prisma/index.js'

const prisma = new PrismaClient();

// the properties methods all are inherited by primsa variable 

const main  = async()=>{
    // inserting data 
    // we must send data inside data obj while sending data 
    // const user = await prisma.user.create({
    // data: {
    //     name: "tests",
    //     email: "testa@gmail.com"
    // }

    // })
    // console.log(user)

    // read data
    // const users = await prisma.user.findMany()
    // console.log(users)

    // const user = await prisma.user.findUnique({
    //     where: {id:1}
    // })
    // console.log(user)


    //update data 
    // const updated_user = await prisma.user.update({
    //     where : {id: 1}, 
    //     data: {
    //         name:"testing"
    //     }
    // }) 
    // console.log(updated_user)

    // delete data
    const deletedUser = await prisma.user.deleteMany({
        where : {name: "testing"}
        
    })
    console.log(deletedUser)
}
main().catch((e)=>{
    console.log("error")
})
.finally(async()=>{
    await prisma.$disconnect()
})